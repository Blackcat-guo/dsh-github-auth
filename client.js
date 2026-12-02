window.__ModuleLoader__.load({
  id: '@local/github-auth',
  factory(require) {
    const React = require('react')
    const h = React.createElement

    const TOKEN = {
      text: 'var(--dsw-alias-label-primary, currentColor)',
      sub: 'var(--dsw-alias-label-secondary, rgba(127,127,127,.92))',
      faint: 'var(--dsw-alias-label-tertiary, rgba(127,127,127,.7))',
      bg1: 'var(--dsw-alias-bg-layer-1, rgba(127,127,127,.04))',
      bg2: 'var(--dsw-alias-bg-layer-2, rgba(127,127,127,.09))',
      border: 'var(--dsw-alias-border-l2, rgba(127,127,127,.28))',
      brand: 'var(--dsw-alias-brand-primary, #4f8cff)',
      link: 'var(--dsw-alias-link, #4f8cff)',
      radiusLg: 'var(--dsw-alias-radius-lg, 12px)',
      radiusMd: 'var(--dsw-alias-radius-md, 10px)',
      radiusSm: 'var(--dsw-alias-radius-sm, 8px)',
      font: 'var(--dsw-alias-font-family, inherit)',
    }

    const TEXT = {
      zh: {
        sectionLabel: 'GitHub 登录',
        title: 'GitHub 登录',
        tagline: '一次授权，长期保留 · 让 git 不再反复要密码',
        intro:
          '把 GitHub 令牌存进 DSH 的本机凭证库，页面里随时能看到当前登录的账号；开启 git 免密后，push / pull 私有仓库不再逐次输入凭据。令牌只留在本机，不会回显，也不会写进配置。',
        statusTitle: '登录状态',
        loading: '读取中…',
        notConfigured: '尚未登录 GitHub',
        notConfiguredBrief: '粘贴一个令牌即可长期保留登录状态。',
        signedIn: '已登录',
        invalid: '令牌已失效',
        account: '账号',
        name: '名称',
        tokenType: '令牌类型',
        scopes: '授权范围',
        savedAt: '保存时间',
        checkedAt: '最后校验',
        noScopes: '无（细粒度令牌通常不列范围）',
        tokenTypes: { classic: '经典令牌', 'fine-grained': '细粒度令牌', oauth: 'OAuth 令牌', user: '用户令牌', server: '服务令牌', refresh: '刷新令牌', unknown: '未知类型' },
        credsUnavailable: '当前环境没有提供凭证服务，无法保存登录状态。',
        loginTitle: '登录 / 更换令牌',
        tokenPlaceholder: '粘贴 GitHub 令牌（ghp_… 或 github_pat_…）',
        save: '保存并校验',
        saving: '校验中…',
        needToken: '请先粘贴令牌。',
        savedOk: '已保存，登录状态会一直保留。',
        saveFail: '保存失败',
        createToken: '在 GitHub 创建令牌 →',
        hintScopes: '需要代码读写请勾 repo；只想读取账号勾 read:user 即可。',
        verify: '重新校验',
        verified: '校验通过，令牌仍有效。',
        verifyFail: '校验失败',
        changeToken: '更换令牌',
        logout: '退出登录',
        loggedOut: '已退出登录，令牌已删除。',
        gitTitle: 'git 免密（可选）',
        gitOff: '未启用。启用后本机会记住凭据，push / pull 私有仓库不再输入密码。',
        gitOn: '已启用。git 会从本机文件读取凭据，push / pull 免输入。',
        gitEnable: '启用 git 免密',
        gitDisable: '停用 git 免密',
        gitFile: '凭据文件',
        gitNote: '凭据以 0600 权限写入本机文件，仅当前用户可读；停用或退出登录会一并清除。',
        gitEnabledMsg: '已启用 git 免密。',
        gitDisabledMsg: '已停用 git 免密，凭据文件已删除。',
        cloneTitle: '常用命令',
        copyClone: '复制 clone 命令',
        copied: '已复制到剪贴板。',
        copyFail: '复制失败，请手动选择。',
        othersTitle: '本机其他登录态',
        othersLoading: '读取中…',
        othersNone: '本机凭证库暂无其他记录。',
        othersCount: (n) => `本机 DSH 凭证库共保存 ${n} 项登录凭据；本版只管理 GitHub，其他将随后续版本开放。`,
        othersUnavailable: '凭证服务不可用。',
        loadFail: '读取状态失败。',
        verifiedAtNever: '—',
        privacy: '安全：令牌存于 DSH 凭证库（本机），页面不回显明文；除 api.github.com 外不外发。',
      },
      en: {
        sectionLabel: 'GitHub sign-in',
        title: 'GitHub sign-in',
        tagline: 'Authorize once, keep it · stop retyping git passwords',
        intro:
          'Store a GitHub token in DSH\u2019s local credential store, see the signed-in account here, and let git push/pull private repos without prompting. The token stays local, is never shown back, and never enters configuration.',
        statusTitle: 'Sign-in status',
        loading: 'Reading\u2026',
        notConfigured: 'Not signed in to GitHub',
        notConfiguredBrief: 'Paste a token once to keep the session.',
        signedIn: 'Signed in',
        invalid: 'Token expired',
        account: 'Account',
        name: 'Name',
        tokenType: 'Token type',
        scopes: 'Scopes',
        savedAt: 'Saved',
        checkedAt: 'Last checked',
        noScopes: 'none (fine-grained tokens usually list none)',
        tokenTypes: { classic: 'Classic', 'fine-grained': 'Fine-grained', oauth: 'OAuth', user: 'User', server: 'Server', refresh: 'Refresh', unknown: 'Unknown' },
        credsUnavailable: 'This environment provides no credential service, so sign-in cannot be stored.',
        loginTitle: 'Sign in / replace token',
        tokenPlaceholder: 'Paste a GitHub token (ghp_… or github_pat_…)',
        save: 'Save and verify',
        saving: 'Verifying\u2026',
        needToken: 'Paste a token first.',
        savedOk: 'Saved. Your sign-in is kept.',
        saveFail: 'Save failed',
        createToken: 'Create a token on GitHub \u2192',
        hintScopes: 'Tick repo for code read/write; read:user alone is enough to read the account.',
        verify: 'Re-verify',
        verified: 'Verified, the token is still valid.',
        verifyFail: 'Verification failed',
        changeToken: 'Replace token',
        logout: 'Sign out',
        loggedOut: 'Signed out, token removed.',
        gitTitle: 'git without prompts (optional)',
        gitOff: 'Off. Enable to let this machine remember the credential so push/pull stops asking.',
        gitOn: 'On. git reads the credential from a local file; push/pull no longer prompt.',
        gitEnable: 'Enable git credential helper',
        gitDisable: 'Disable git credential helper',
        gitFile: 'Credential file',
        gitNote: 'Written 0600 to a local file only the current user can read; disabling or signing out removes it.',
        gitEnabledMsg: 'git credential helper enabled.',
        gitDisabledMsg: 'Disabled; credential file removed.',
        cloneTitle: 'Common commands',
        copyClone: 'Copy clone command',
        copied: 'Copied to clipboard.',
        copyFail: 'Copy failed, please select manually.',
        othersTitle: 'Other sign-ins on this machine',
        othersLoading: 'Reading\u2026',
        othersNone: 'No other credentials in the local store yet.',
        othersCount: (n) => `${n} credential record(s) are stored in DSH\u2019s local credential store; this version manages GitHub only, others come later.`,
        othersUnavailable: 'Credential service unavailable.',
        loadFail: 'Could not read status.',
        verifiedAtNever: '\u2014',
        privacy: 'Security: the token lives in the local DSH credential store, is never shown back, and is only sent to api.github.com.',
      },
    }

    function api(path, method, body) {
      const options = { method: method || 'GET', credentials: 'same-origin', headers: {} }
      if (body !== undefined) {
        options.headers['content-type'] = 'application/json'
        options.body = JSON.stringify(body)
      }
      return fetch(path, options).then(
        async (response) => {
          let data = null
          try {
            data = await response.json()
          } catch {
            /* a non-JSON body is reported as a status-only failure */
          }
          return { ok: response.ok, status: response.status, data }
        },
        (error) => ({ ok: false, status: 0, data: { error: String(error && error.message ? error.message : error) } }),
      )
    }

    function fmtTime(value) {
      if (typeof value !== 'string' || value.length === 0) return TEXT.zh.verifiedAtNever
      const date = new Date(value)
      if (Number.isNaN(date.getTime())) return value
      const pad = (n) => String(n).padStart(2, '0')
      return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`
    }

    const cardStyle = {
      background: TOKEN.bg1,
      border: `1px solid ${TOKEN.border}`,
      borderRadius: TOKEN.radiusLg,
      padding: '14px 16px',
      marginTop: 12,
    }

    const h2Style = { fontSize: 14, fontWeight: 600, margin: '0 0 10px', color: TOKEN.text }

    function Row(props) {
      return h(
        'div',
        { style: { display: 'flex', gap: 12, padding: '5px 0', fontSize: 13, lineHeight: 1.5, alignItems: 'baseline' } },
        h('div', { style: { flex: '0 0 84px', color: TOKEN.sub } }, props.label),
        h('div', { style: { flex: 1, minWidth: 0, color: TOKEN.text, wordBreak: 'break-word' } }, props.children),
      )
    }

    function Badge(props) {
      const tone = props.tone || 'muted'
      const color = tone === 'good' ? 'rgba(52,168,108,.95)' : tone === 'bad' ? 'rgba(226,86,86,.95)' : TOKEN.sub
      const bg = tone === 'good' ? 'rgba(52,168,108,.14)' : tone === 'bad' ? 'rgba(226,86,86,.14)' : TOKEN.bg2
      return h(
        'span',
        {
          style: {
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            fontSize: 12,
            padding: '2px 9px',
            borderRadius: 999,
            color,
            background: bg,
            border: `1px solid ${tone === 'good' ? 'rgba(52,168,108,.4)' : tone === 'bad' ? 'rgba(226,86,86,.4)' : TOKEN.border}`,
          },
        },
        h('span', { style: { width: 7, height: 7, borderRadius: '50%', background: color, display: 'inline-block' } }),
        props.children,
      )
    }

    function Btn(props) {
      const primary = props.primary === true
      const disabled = props.disabled === true
      return h(
        'button',
        {
          type: 'button',
          onClick: disabled ? undefined : props.onClick,
          disabled,
          style: {
            appearance: 'none',
            border: `1px solid ${primary ? TOKEN.brand : TOKEN.border}`,
            background: primary ? TOKEN.brand : 'transparent',
            color: primary ? '#fff' : TOKEN.text,
            fontSize: 13,
            fontWeight: 500,
            padding: '7px 14px',
            borderRadius: TOKEN.radiusMd,
            cursor: disabled ? 'default' : 'pointer',
            opacity: disabled ? 0.55 : 1,
          },
        },
        props.children,
      )
    }

    function Note(props) {
      const tone = props.tone || 'info'
      const color = tone === 'good' ? 'rgba(52,168,108,.95)' : tone === 'bad' ? 'rgba(226,86,86,.95)' : tone === 'warn' ? 'rgba(214,150,40,.98)' : TOKEN.sub
      return h('div', { style: { marginTop: 10, fontSize: 12.5, lineHeight: 1.55, color } }, props.children)
    }

    function GithubAuthSection(props) {
      const lang = props.lang === 'en' ? 'en' : 'zh'
      const t = TEXT[lang]
      const [status, setStatus] = React.useState(null)
      const [loading, setLoading] = React.useState(true)
      const [token, setToken] = React.useState('')
      const [busy, setBusy] = React.useState(false)
      const [msg, setMsg] = React.useState(null)
      const [editing, setEditing] = React.useState(false)
      const [others, setOthers] = React.useState(null)

      const refresh = React.useCallback(async () => {
        setLoading(true)
        const result = await api('/github-auth/status')
        if (result.ok && result.data) {
          setStatus(result.data)
        } else {
          setMsg({ tone: 'bad', text: (result.data && result.data.error) || t.loadFail })
        }
        setLoading(false)
      }, [t])

      const loadOthers = React.useCallback(async () => {
        const result = await api('/github-auth/providers')
        if (result.ok && result.data) setOthers(result.data)
      }, [])

      React.useEffect(() => {
        refresh()
        loadOthers()
      }, [refresh, loadOthers])

      async function save() {
        if (!token.trim()) {
          setMsg({ tone: 'warn', text: t.needToken })
          return
        }
        setBusy(true)
        setMsg(null)
        const result = await api('/github-auth/token', 'POST', { token: token.trim() })
        setBusy(false)
        if (result.ok && result.data && result.data.ok) {
          setStatus(result.data.status)
          setToken('')
          setEditing(false)
          setMsg({ tone: 'good', text: t.savedOk })
          loadOthers()
        } else {
          setMsg({ tone: 'bad', text: (result.data && result.data.error) || t.saveFail })
        }
      }

      async function verify() {
        setBusy(true)
        setMsg(null)
        const result = await api('/github-auth/verify', 'POST', {})
        setBusy(false)
        if (result.data && result.data.status) setStatus(result.data.status)
        setMsg(result.ok ? { tone: 'good', text: t.verified } : { tone: 'bad', text: (result.data && result.data.error) || t.verifyFail })
      }

      async function logout() {
        setBusy(true)
        setMsg(null)
        const result = await api('/github-auth/logout', 'POST', {})
        setBusy(false)
        if (result.data && result.data.status) setStatus(result.data.status)
        setEditing(false)
        setMsg({ tone: 'info', text: t.loggedOut })
        loadOthers()
      }

      async function toggleGit(next) {
        setBusy(true)
        setMsg(null)
        const result = await api('/github-auth/git', 'POST', { enabled: next })
        setBusy(false)
        if (result.ok && result.data) {
          setStatus((prev) => (prev ? { ...prev, gitEnabled: result.data.enabled === true } : prev))
          setMsg({ tone: next ? 'good' : 'info', text: next ? t.gitEnabledMsg : t.gitDisabledMsg })
        } else {
          setMsg({ tone: 'bad', text: (result.data && result.data.error) || t.saveFail })
        }
      }

      async function copy(text) {
        try {
          await navigator.clipboard.writeText(text)
          setMsg({ tone: 'good', text: t.copied })
        } catch {
          setMsg({ tone: 'warn', text: t.copyFail })
        }
      }

      const configured = status && status.configured === true
      const valid = status && status.valid === true
      const login = status && status.login ? status.login : ''
      const gitEnabled = status && status.gitEnabled === true
      const showForm = !configured || editing

      const statusChildren = []

      if (loading && status === null) {
        statusChildren.push(h('div', { key: 'load', style: { color: TOKEN.sub, fontSize: 13 } }, t.loading))
      } else if (!configured) {
        statusChildren.push(
          h(
            'div',
            { key: 'none', style: { display: 'flex', alignItems: 'center', gap: 10 } },
            h(Badge, { tone: 'muted' }, t.notConfigured),
          ),
        )
        statusChildren.push(h(Note, { key: 'none-brief' }, t.notConfiguredBrief))
        if (status && status.credentialsAvailable === false) {
          statusChildren.push(h(Note, { key: 'creds', tone: 'bad' }, t.credsUnavailable))
        }
      } else {
        statusChildren.push(
          h(
            'div',
            { key: 'head', style: { display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 } },
            status.avatarUrl
              ? h('img', {
                  src: status.avatarUrl,
                  alt: login,
                  width: 40,
                  height: 40,
                  style: { width: 40, height: 40, borderRadius: '50%', border: `1px solid ${TOKEN.border}`, objectFit: 'cover' },
                })
              : h('div', { style: { width: 40, height: 40, borderRadius: '50%', background: TOKEN.bg2, border: `1px solid ${TOKEN.border}` } }),
            h(
              'div',
              { style: { minWidth: 0 } },
              h('div', { style: { fontSize: 15, fontWeight: 600, color: TOKEN.text } }, login ? '@' + login : t.account),
              status.name ? h('div', { style: { fontSize: 12.5, color: TOKEN.sub } }, status.name) : null,
            ),
            h('div', { style: { marginLeft: 'auto' } }, h(Badge, { tone: valid ? 'good' : 'bad' }, valid ? t.signedIn : t.invalid)),
          ),
        )
        if (status.error) statusChildren.push(h(Note, { key: 'err', tone: 'bad' }, status.error))
        statusChildren.push(
          h('div', { key: 'rows' },
            h(Row, { label: t.account }, login || '—'),
            h(Row, { label: t.tokenType }, (t.tokenTypes[status.tokenType] || status.tokenType || '—')),
            h(Row, { label: t.scopes }, (Array.isArray(status.scopes) && status.scopes.length > 0 ? status.scopes.join(', ') : t.noScopes)),
            h(Row, { label: t.savedAt }, fmtTime(status.savedAt)),
            h(Row, { label: t.checkedAt }, fmtTime(status.checkedAt)),
          ),
        )
      }

      const formChildren = []
      if (showForm) {
        formChildren.push(
          h('input', {
            key: 'input',
            type: 'password',
            autoComplete: 'off',
            spellCheck: false,
            value: token,
            placeholder: t.tokenPlaceholder,
            onChange: (event) => setToken(event.target.value),
            onKeyDown: (event) => {
              if (event.key === 'Enter') save()
            },
            style: {
              width: '100%',
              boxSizing: 'border-box',
              padding: '9px 12px',
              fontSize: 13,
              fontFamily: TOKEN.font,
              color: TOKEN.text,
              background: TOKEN.bg2,
              border: `1px solid ${TOKEN.border}`,
              borderRadius: TOKEN.radiusMd,
              outline: 'none',
            },
          }),
        )
        formChildren.push(
          h(
            'div',
            { key: 'actions', style: { display: 'flex', gap: 8, marginTop: 10, flexWrap: 'wrap', alignItems: 'center' } },
            h(Btn, { primary: true, onClick: save, disabled: busy }, busy ? t.saving : t.save),
            h(
              'a',
              {
                href: 'https://github.com/settings/tokens/new?scopes=repo,read:user&description=DSH',
                target: '_blank',
                rel: 'noreferrer',
                style: { color: TOKEN.link, fontSize: 12.5, textDecoration: 'none' },
              },
              t.createToken,
            ),
          ),
        )
        formChildren.push(h(Note, { key: 'hint' }, t.hintScopes))
      } else {
        formChildren.push(
          h(
            'div',
            { key: 'manage', style: { display: 'flex', gap: 8, flexWrap: 'wrap' } },
            h(Btn, { onClick: verify, disabled: busy }, t.verify),
            h(Btn, { onClick: () => { setEditing(true); setToken(''); setMsg(null) }, disabled: busy }, t.changeToken),
            h(Btn, { onClick: logout, disabled: busy }, t.logout),
          ),
        )
      }

      const gitCard = configured
        ? h(
            'div',
            { style: cardStyle },
            h('div', { style: h2Style }, t.gitTitle),
            h('div', { style: { fontSize: 13, lineHeight: 1.55, color: TOKEN.sub } }, gitEnabled ? t.gitOn : t.gitOff),
            h(
              'div',
              { style: { display: 'flex', gap: 8, marginTop: 10, flexWrap: 'wrap' } },
              h(Btn, { primary: !gitEnabled, onClick: () => toggleGit(!gitEnabled), disabled: busy }, gitEnabled ? t.gitDisable : t.gitEnable),
              h(Btn, { onClick: () => copy(`git clone https://github.com/${login || '<user>'}/<repo>.git`), disabled: busy }, t.copyClone),
            ),
            h('div', { style: { marginTop: 8, fontSize: 11.5, color: TOKEN.faint, wordBreak: 'break-all' } }, `${t.gitFile}: ~/.dsh/state/github-auth/git-credentials`),
            h(Note, {}, t.gitNote),
          )
        : null

      let othersLine = null
      if (others && others.available === true) {
        const count = Array.isArray(others.records) ? others.records.length : 0
        othersLine = count > 0 ? t.othersCount(count) : t.othersNone
      } else if (others && others.available === false) {
        othersLine = t.othersUnavailable
      } else {
        othersLine = t.othersLoading
      }

      return h(
        'div',
        { style: { fontFamily: TOKEN.font, color: TOKEN.text, padding: '4px 2px 24px', maxWidth: 620 } },
        h('div', { style: { fontSize: 17, fontWeight: 650, margin: 0 } }, t.title),
        h('div', { style: { fontSize: 12.5, color: TOKEN.sub, marginTop: 2 } }, t.tagline),
        h('p', { style: { fontSize: 13, lineHeight: 1.6, color: TOKEN.sub, marginTop: 10 } }, t.intro),

        h('div', { style: cardStyle },
          h('div', { style: h2Style }, t.statusTitle),
          statusChildren,
        ),

        h('div', { style: cardStyle },
          h('div', { style: h2Style }, t.loginTitle),
          formChildren,
        ),

        gitCard,

        h('div', { style: cardStyle },
          h('div', { style: h2Style }, t.othersTitle),
          h('div', { style: { fontSize: 12.5, lineHeight: 1.55, color: TOKEN.sub } }, othersLine),
        ),

        msg ? h(Note, { tone: msg.tone }, msg.text) : null,
        h('div', { style: { marginTop: 12, fontSize: 11.5, lineHeight: 1.5, color: TOKEN.faint } }, t.privacy),
      )
    }

    function localeOf(ctx) {
      return ctx.get ? ctx.get('locale') : undefined
    }

    function langOf(locale) {
      if (locale) {
        try {
          const active = locale.getSnapshot().active
          if (typeof active === 'string') return active.slice(0, 2).toLowerCase() === 'zh' ? 'zh' : 'en'
        } catch {
          /* fall through */
        }
      }
      const documentLang = typeof document === 'undefined' ? '' : String(document.documentElement.lang || '')
      return documentLang.slice(0, 2).toLowerCase() === 'zh' ? 'zh' : 'en'
    }

    function registerSettingsSection(ctx) {
      ctx.slots.inject('settings.section', () => {
        const locale = localeOf(ctx)
        let dispose = null
        let unsubscribe = null
        const register = () => {
          const lang = langOf(locale)
          dispose = ctx.slots.register(
            {
              name: 'settings.section',
              id: 'github-auth',
              order: 91,
              label: () => (lang === 'zh' ? 'GitHub 登录' : 'GitHub sign-in'),
              inject: () => ({ lang }),
            },
            GithubAuthSection,
          )
        }
        const rerender = () => {
          if (dispose) dispose()
          register()
        }
        register()
        if (locale && typeof locale.subscribe === 'function') {
          try {
            unsubscribe = locale.subscribe(rerender)
          } catch {
            /* a locale service without usable subscribe still renders once */
          }
        }
        return () => {
          if (unsubscribe) unsubscribe()
          if (dispose) dispose()
        }
      })
    }

    return {
      name: 'github-auth',
      inject: ['slots'],
      apply(ctx) {
        registerSettingsSection(ctx)
      },
    }
  },
})
