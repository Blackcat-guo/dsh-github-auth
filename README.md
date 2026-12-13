# GitHub 登录（@local/github-auth）

在 DSH 里长期保留 GitHub 登录状态：粘一次令牌，页面随时看到当前账号，可让 git push / pull 私有仓库不再反复输入凭据。

## 它做什么

- **持久登录态**：令牌存进 DSH 本机凭证库（`ctx.credentials` 记录 `github-auth/github`），不进配置、不回显、重启仍在。
- **身份可视**：调用 `api.github.com/user` 显示 @账号、头像、令牌类型（经典 / 细粒度）、授权范围、保存与校验时间。
- **令牌有效期检查**：401/403 明确提示「令牌失效」，可一键重新校验或更换。
- **git 免密（可选）**：把凭据写入 `~/.dsh/state/github-auth/git-credentials`（0600），并设置 `credential.https://github.com.helper = store --file=…`；停用或退出登录会清理。
- **退出登录**：删除凭证记录。

安全边界：只与 `api.github.com` 通信，令牌仅出现在该请求的 `Authorization` 头；页面拿到的是账号信息，不是令牌本体。

## 界面

设置 → **GitHub 登录**（`settings.section`，order 91）。四张卡：登录状态 / 登录·更换令牌 / git 免密 / 本机其他登录态。中英双语，跟随 DSH locale 自动切换。

## Host 路由（同源，`auth: 'required'` 鉴权，仅本机 owner Peer）

兼容 DSH `0.3.0-rc.1` 及以上（`engines.dsh: ^0.3.0-rc.1`）。路由用 0.3 内核的 `webServer.register({ kind: 'exact', auth: 'required', … })` 注册，未认证请求在进入 handler 前即被 connection 监听器拒绝；handler 收到的 `peer` 再确认 `principal.kind === 'owner'`。

| 方法 | 路径 | 作用 |
|---|---|---|
| GET | `/github-auth/status` | 当前账号、令牌是否仍有效、git 免密开关 |
| POST | `/github-auth/token` | `{ token }` 校验后保存 |
| POST | `/github-auth/verify` | 重新校验已存令牌 |
| POST | `/github-auth/logout` | 删除令牌（并停用 git 免密） |
| GET | `/github-auth/git` | git 免密是否启用 |
| POST | `/github-auth/git` | `{ enabled: boolean }` 启用/停用 |
| GET | `/github-auth/providers` | 只读列出本机凭证记录数 |

## 文件

- `index.js` — Host 半：凭证读写、GitHub 校验、git 配置、路由注册
- `client.js` — Client 半：`settings.section` 页面（React.createElement，无构建链）
- `cordis.patch.yml` — 插入 `github-auth` 行
- `locale/{zh,en}.json` — 标题与描述
- `icon.svg` — 图标

## 安装

仓库：<https://github.com/Blackcat-guo/dsh-github-auth>

```bash
git clone https://github.com/Blackcat-guo/dsh-github-auth.git ~/dsh-github-auth
```

然后在 Harness 内用 plugin_manager 安装该目录：

```
plugin_manager(action="install_bundle", target="/root/dsh-github-auth")
```

装好后重开 DSH Web，进 **设置 → GitHub 登录**，粘贴令牌即可。

## 令牌权限

- 代码读写：`repo`
- 仅读账号：`read:user`
- 细粒度令牌：Repository access 至少勾选目标仓库的 Contents: Read and write。

## 已知边界

- 仅管理 GitHub；`/providers` 只读列出其他已存记录，后续版本再开放。
- OAuth 网页授权（Device Flow）未内置，当前用 PAT；如需可后续补。
