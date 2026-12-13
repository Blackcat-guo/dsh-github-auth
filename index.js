/**
 * Host half of the GitHub sign-in bundle.
 *
 * The page is rendered by client.js. This half owns the one thing the browser
 * cannot do: keep a durable GitHub authorization and touch the machine. It
 * stores the token as a DSH credential record (never in configuration) and
 * exposes small routes through the host web server, admitted by the
 * composition's connection listener (`auth: 'required'`):
 *
 *   GET  /github-auth/status   - current account + token validity
 *   POST /github-auth/token    - validate and store a pasted token
 *   POST /github-auth/verify   - re-check the stored token now
 *   POST /github-auth/logout   - forget the stored token
 *   GET  /github-auth/git      - is the git credential helper installed
 *   POST /github-auth/git      - enable/disable push-without-prompt
 *   GET  /github-auth/providers- read-only list of stored credential records
 *
 * Only api.github.com is contacted. The token never leaves the host except in
 * the Authorization header of that one request, and is never returned to the
 * page or written to configuration.
 */

import { execFile } from 'node:child_process'
import { chmodSync, existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'

const name = 'github-auth'
const inject = ['webServer']

const STATUS_PATH = '/github-auth/status'
const TOKEN_PATH = '/github-auth/token'
const VERIFY_PATH = '/github-auth/verify'
const LOGOUT_PATH = '/github-auth/logout'
const GIT_PATH = '/github-auth/git'
const PROVIDERS_PATH = '/github-auth/providers'

/** The credential record this plugin owns: `<owner>/<id>`. */
const RECORD_KEY = 'github-auth/github'

const GIT_DIR = join(homedir(), '.dsh', 'state', 'github-auth')
const GIT_FILE = join(GIT_DIR, 'git-credentials')

const MAX_BODY_BYTES = 16 * 1024
const PROBE_TIMEOUT_MS = 8 * 1000

function sendJson(res, status, payload) {
  res.statusCode = status
  res.setHeader('content-type', 'application/json; charset=utf-8')
  res.setHeader('cache-control', 'no-store')
  res.end(JSON.stringify(payload))
}

function sendMethodNotAllowed(res, allow) {
  res.statusCode = 405
  res.setHeader('allow', allow)
  res.end()
}

/** Collect a bounded request body as text; null once it passes the ceiling. */
async function readBoundedBody(req) {
  const chunks = []
  let size = 0
  for await (const chunk of req) {
    size += chunk.byteLength
    if (size > MAX_BODY_BYTES) {
      req.resume()
      return null
    }
    chunks.push(chunk)
  }
  return Buffer.concat(chunks, size).toString('utf8')
}

function runGit(args) {
  return new Promise((resolve) => {
    execFile(
      'git',
      args,
      {
        timeout: PROBE_TIMEOUT_MS,
        maxBuffer: 1024 * 1024,
        env: { ...process.env, PATH: `/usr/bin:/bin:/usr/local/bin:${process.env.PATH ?? ''}` },
      },
      (error, stdout, stderr) => {
        resolve({
          code: error && typeof error.code === 'number' ? error.code : error ? 1 : 0,
          stdout: String(stdout ?? ''),
          stderr: String(stderr ?? ''),
        })
      },
    )
  })
}

/** Which kind of GitHub token this string looks like. */
function tokenTypeOf(token) {
  if (typeof token !== 'string') return 'unknown'
  if (token.startsWith('github_pat_')) return 'fine-grained'
  if (token.startsWith('ghp_')) return 'classic'
  if (token.startsWith('gho_')) return 'oauth'
  if (token.startsWith('ghu_')) return 'user'
  if (token.startsWith('ghs_')) return 'server'
  if (token.startsWith('ghr_')) return 'refresh'
  return 'unknown'
}

/**
 * Ask GitHub who this token is. Never throws; a failure is a `valid: false`.
 * Scopes only exist on classic tokens (x-oauth-scopes); fine-grained tokens
 * report none, so the page shows "细粒度令牌" without a scope list.
 */
async function whoAmI(token) {
  let response
  try {
    response = await fetch('https://api.github.com/user', {
      headers: {
        accept: 'application/vnd.github+json',
        authorization: `Bearer ${token}`,
        'user-agent': 'dsh-github-auth',
      },
      signal: AbortSignal.timeout(PROBE_TIMEOUT_MS),
    })
  } catch (error) {
    return { valid: false, error: `无法连接 GitHub：${error instanceof Error ? error.message : String(error)}` }
  }
  if (response.status === 401) return { valid: false, error: '令牌无效或已过期（401）' }
  if (response.status === 403) return { valid: false, error: 'GitHub 拒绝访问（403），可能被限流或权限不足' }
  if (!response.ok) return { valid: false, error: `GitHub 返回 ${response.status}` }
  let body
  try {
    body = await response.json()
  } catch {
    return { valid: false, error: 'GitHub 未返回可解析的 JSON' }
  }
  const rawScopes = response.headers.get('x-oauth-scopes')
  const scopes = rawScopes
    ? rawScopes.split(',').map((entry) => entry.trim()).filter((entry) => entry.length > 0)
    : []
  return {
    valid: true,
    login: typeof body.login === 'string' ? body.login : null,
    name: typeof body.name === 'string' ? body.name : null,
    avatarUrl: typeof body.avatar_url === 'string' ? body.avatar_url : null,
    scopes,
    tokenType: tokenTypeOf(token),
  }
}

function getCredentials(ctx) {
  const credentials = ctx.get('credentials')
  if (credentials === undefined || credentials === null) return null
  return credentials
}

async function readStored(ctx) {
  const credentials = getCredentials(ctx)
  if (credentials === null) return { available: false }
  try {
    const record = await credentials.readRecord(RECORD_KEY)
    return { available: true, record: record ?? null }
  } catch (error) {
    return { available: true, record: null, error: error instanceof Error ? error.message : String(error) }
  }
}

async function saveStored(ctx, token, info) {
  const credentials = getCredentials(ctx)
  if (credentials === null) throw new Error('凭证服务不可用，无法保存')
  const savedAt = new Date().toISOString()
  await credentials.modifyRecord(RECORD_KEY, async (current) => ({
    kind: 'grant',
    payload: {
      ...(current && current.payload ? current.payload : {}),
      token,
      login: info.login ?? null,
      name: info.name ?? null,
      avatarUrl: info.avatarUrl ?? null,
      scopes: info.scopes ?? [],
      tokenType: info.tokenType ?? tokenTypeOf(token),
      savedAt,
      verifiedAt: savedAt,
    },
  }))
  return { savedAt }
}

async function deleteStored(ctx) {
  const credentials = getCredentials(ctx)
  if (credentials === null) return false
  try {
    await credentials.deleteRecord(RECORD_KEY)
    return true
  } catch {
    return false
  }
}

/** Build the page's whole truth: are we configured, and is the token still good. */
async function buildStatus(ctx) {
  const stored = await readStored(ctx)
  if (!stored.available) {
    return {
      configured: false,
      valid: false,
      credentialsAvailable: false,
      error: '当前 composition 未提供凭证服务（credentials）',
    }
  }
  const record = stored.record
  const payload = record && record.payload ? record.payload : {}
  const token = typeof payload.token === 'string' ? payload.token : null
  if (!token) {
    return {
      configured: false,
      valid: false,
      credentialsAvailable: true,
      gitEnabled: await gitEnabled(),
      error: stored.error ?? null,
    }
  }
  const info = await whoAmI(token)
  return {
    configured: true,
    valid: info.valid,
    credentialsAvailable: true,
    login: info.valid ? info.login : payload.login ?? null,
    name: info.valid ? info.name : payload.name ?? null,
    avatarUrl: info.valid ? info.avatarUrl : payload.avatarUrl ?? null,
    scopes: info.valid ? info.scopes : payload.scopes ?? [],
    tokenType: payload.tokenType ?? tokenTypeOf(token),
    savedAt: payload.savedAt ?? null,
    checkedAt: new Date().toISOString(),
    gitEnabled: await gitEnabled(),
    error: info.valid ? null : info.error ?? null,
  }
}

async function gitEnabled() {
  if (!existsSync(GIT_FILE)) return false
  const result = await runGit(['config', '--global', '--get', 'credential.https://github.com.helper'])
  return result.code === 0 && result.stdout.includes(GIT_FILE)
}

async function enableGit(login, token) {
  mkdirSync(GIT_DIR, { recursive: true, mode: 0o700 })
  const user = encodeURIComponent(login && login.length > 0 ? login : 'x-access-token')
  writeFileSync(GIT_FILE, `https://${user}:${token}@github.com\n`, { mode: 0o600 })
  try {
    chmodSync(GIT_FILE, 0o600)
  } catch {
    /* best effort: the file was created 0600 already */
  }
  await runGit(['config', '--global', 'credential.https://github.com.helper', `store --file=${GIT_FILE}`])
  await runGit(['config', '--global', 'credential.https://github.com.username', login ?? 'x-access-token'])
  return { file: GIT_FILE, enabled: await gitEnabled() }
}

async function disableGit() {
  await runGit(['config', '--global', '--unset-all', 'credential.https://github.com.helper'])
  await runGit(['config', '--global', '--unset-all', 'credential.https://github.com.username'])
  try {
    if (existsSync(GIT_FILE)) rmSync(GIT_FILE, { force: true })
  } catch {
    /* a locked file is reported below by the enabled check */
  }
  return { enabled: await gitEnabled() }
}

/**
 * Register the GitHub routes on the host web server.
 *
 * `auth: 'required'` is the 0.3.x route policy: the web server asks the
 * connection listener to admit the request before the handler runs, so an
 * unauthenticated browser gets a rejection without reaching this code. The
 * handler still checks the admitted Peer's principal because these routes
 * change credentials and git configuration, which only the local owner may do.
 *
 * @param ctx - Host Context carrying the composition's `webServer`.
 */
export function apply(ctx) {
  /** Reject a non-owner Peer; true when the response is already sent. */
  const denied = (res, peer) => {
    if (peer !== undefined && peer.principal.kind !== 'owner') {
      sendJson(res, 403, { ok: false, error: '仅限本机所有者访问' })
      return true
    }
    return false
  }

  ctx.effect(
    () =>
      ctx.webServer.register({
        kind: 'exact',
        path: STATUS_PATH,
        auth: 'required',
        handler: async (req, res, peer) => {
          if (denied(res, peer)) return
          if (req.method !== 'GET') return sendMethodNotAllowed(res, 'GET')
          try {
            sendJson(res, 200, await buildStatus(ctx))
          } catch (error) {
            sendJson(res, 500, { configured: false, valid: false, error: error instanceof Error ? error.message : String(error) })
          }
        },
      }),
    `github-auth: GET ${STATUS_PATH}`,
  )

  ctx.effect(
    () =>
      ctx.webServer.register({
        kind: 'exact',
        path: TOKEN_PATH,
        auth: 'required',
        handler: async (req, res, peer) => {
          if (denied(res, peer)) return
          if (req.method !== 'POST') return sendMethodNotAllowed(res, 'POST')
          const text = await readBoundedBody(req)
          if (text === null) return sendJson(res, 413, { ok: false, error: '请求体过大' })
          let body
          try {
            body = JSON.parse(text)
          } catch {
            return sendJson(res, 400, { ok: false, error: '请求体必须是 JSON' })
          }
          const token = typeof body?.token === 'string' ? body.token.trim() : ''
          if (token.length < 20 || /\s/.test(token)) {
            return sendJson(res, 400, { ok: false, error: '令牌格式不对，请粘贴完整的一串' })
          }
          const info = await whoAmI(token)
          if (!info.valid) return sendJson(res, 400, { ok: false, error: info.error ?? '令牌无效' })
          try {
            await saveStored(ctx, token, info)
            sendJson(res, 200, { ok: true, status: await buildStatus(ctx) })
          } catch (error) {
            sendJson(res, 500, { ok: false, error: error instanceof Error ? error.message : String(error) })
          }
        },
      }),
    `github-auth: POST ${TOKEN_PATH}`,
  )

  ctx.effect(
    () =>
      ctx.webServer.register({
        kind: 'exact',
        path: VERIFY_PATH,
        auth: 'required',
        handler: async (req, res, peer) => {
          if (denied(res, peer)) return
          if (req.method !== 'POST') return sendMethodNotAllowed(res, 'POST')
          const stored = await readStored(ctx)
          const payload = stored.record && stored.record.payload ? stored.record.payload : {}
          const token = typeof payload.token === 'string' ? payload.token : null
          if (token === null) return sendJson(res, 400, { ok: false, error: '尚未保存令牌' })
          const info = await whoAmI(token)
          if (info.valid) {
            try {
              await saveStored(ctx, token, { ...info, tokenType: payload.tokenType ?? info.tokenType })
            } catch {
              /* metadata refresh is best-effort; status still reports live validity */
            }
          }
          sendJson(res, 200, { ok: info.valid, status: await buildStatus(ctx) })
        },
      }),
    `github-auth: POST ${VERIFY_PATH}`,
  )

  ctx.effect(
    () =>
      ctx.webServer.register({
        kind: 'exact',
        path: LOGOUT_PATH,
        auth: 'required',
        handler: async (req, res, peer) => {
          if (denied(res, peer)) return
          if (req.method !== 'POST') return sendMethodNotAllowed(res, 'POST')
          await deleteStored(ctx)
          await disableGit()
          sendJson(res, 200, { ok: true, status: await buildStatus(ctx) })
        },
      }),
    `github-auth: POST ${LOGOUT_PATH}`,
  )

  ctx.effect(
    () =>
      ctx.webServer.register({
        kind: 'exact',
        path: GIT_PATH,
        auth: 'required',
        handler: async (req, res, peer) => {
          if (denied(res, peer)) return
          if (req.method === 'GET') return sendJson(res, 200, { enabled: await gitEnabled(), file: GIT_FILE })
          if (req.method !== 'POST') return sendMethodNotAllowed(res, 'GET, POST')
          const text = await readBoundedBody(req)
          if (text === null) return sendJson(res, 413, { ok: false, error: '请求体过大' })
          let body
          try {
            body = text.length > 0 ? JSON.parse(text) : {}
          } catch {
            return sendJson(res, 400, { ok: false, error: '请求体必须是 JSON' })
          }
          if (body?.enabled === true) {
            const stored = await readStored(ctx)
            const payload = stored.record && stored.record.payload ? stored.record.payload : {}
            const token = typeof payload.token === 'string' ? payload.token : null
            if (token === null) return sendJson(res, 400, { ok: false, error: '请先登录 GitHub' })
            const result = await enableGit(payload.login ?? null, token)
            return sendJson(res, 200, { ok: result.enabled, enabled: result.enabled, file: result.file })
          }
          const result = await disableGit()
          sendJson(res, 200, { ok: true, enabled: result.enabled })
        },
      }),
    `github-auth: ${GIT_PATH}`,
  )

  ctx.effect(
    () =>
      ctx.webServer.register({
        kind: 'exact',
        path: PROVIDERS_PATH,
        auth: 'required',
        handler: async (req, res, peer) => {
          if (denied(res, peer)) return
          if (req.method !== 'GET') return sendMethodNotAllowed(res, 'GET')
          const credentials = getCredentials(ctx)
          if (credentials === null) return sendJson(res, 200, { available: false, records: [] })
          try {
            const list = await credentials.listRecords()
            sendJson(res, 200, {
              available: true,
              records: Array.isArray(list)
                ? list.map((entry) => ({
                    key: typeof entry?.key === 'string' ? entry.key : String(entry?.key ?? ''),
                    kind: typeof entry?.kind === 'string' ? entry.kind : null,
                    managedHere: entry?.key === RECORD_KEY,
                  }))
                : [],
            })
          } catch (error) {
            sendJson(res, 500, { available: true, records: [], error: error instanceof Error ? error.message : String(error) })
          }
        },
      }),
    `github-auth: GET ${PROVIDERS_PATH}`,
  )
}

export { inject, name }
