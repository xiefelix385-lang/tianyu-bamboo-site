# Tianyu Bamboo — 获客落地页

面向欧美买家的单页英文独立站，纯静态（HTML/CSS/JS），零后端、零依赖，托管在 Cloudflare Pages 免费套餐。

## 文件说明

| 文件 | 作用 |
|---|---|
| `index.html` | 页面结构 + 全部文案（联系方式、产品、表单都在这里改） |
| `styles.css` | 样式、配色、响应式 |
| `script.js` | 移动端菜单、平滑滚动、表单备份 |
| `public/` | 实际对外发布的静态资源目录（上面三个文件的副本，改完要同步） |
| `wrangler.jsonc` | Cloudflare Workers 静态站点配置（指向 `./public`） |
| `package.json` | wrangler 依赖与 deploy/preview 脚本 |
| `README.md` | 本说明 |

> **改内容时注意**：`public/` 里是真正发布的副本。改完 `index.html`/`styles.css`/`script.js` 后，记得复制到 `public/` 再提交，否则线上不生效。（也可以直接改 `public/` 里的文件。）

**部署方式：Cloudflare Workers + Static Assets（新版 Cloudflare 已把 Pages 合并进 Workers）。**

- 构建命令：**留空**
- 部署命令：`npx wrangler deploy`
- 预览命令：`npx wrangler preview`
- 配置项在 `wrangler.jsonc`：`assets.directory = ./public`

## 部署到 Cloudflare Workers（免费）

1. 登录 [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages** → **Create** → **Workers** → **Connect to Git**。
2. 授权 GitHub，选择仓库 `tianyu-bamboo-site`。
3. 构建设置：
   - Project name：`tianyu-bamboo-site`（与 wrangler.jsonc 的 name 一致）
   - Build command：**留空**
   - Deploy command：`npx wrangler deploy`
   - Preview command：`npx wrangler preview`
4. 点 **Deploy**，约 1–2 分钟出地址，形如 `https://tianyu-bamboo-site.<你的账户>.workers.dev`。
5. （可选）绑定自己的域名：进入该 Worker → **Settings → Domains & Routes → Add custom domain**，按提示加一条 DNS 记录，Cloudflare 免费签发 SSL。

之后每次更新 `main` 分支，Cloudflare 会自动重新部署。

## 询盘表单说明

表单提交到免费表单转发服务 FormSubmit.co，直接把询盘发到 `felix.xie1998@outlook.com`：

- **首次启用**：表单第一次提交后，FormSubmit 会给 `felix.xie1998@outlook.com` 发一封确认邮件，点里面的确认链接即激活。激活前询盘不会转发。
- **换收件邮箱**：改 `index.html` 里 `<form ... action="https://formsubmit.co/你的邮箱">` 这一处即可（表单下方也有一处展示邮箱，一并改）。
- **换表单服务**：把 `action` 换成 Formspree / Getform / 自己的后端地址即可，其余不用动。
- 页面底部始终保留直写邮箱和 WhatsApp 链接，表单服务即使出问题也不丢客户。

## 联系方式（集中修改点）

在 `index.html` 中搜索并替换：

- 邮箱：`felix.xie1998@outlook.com`（出现 5 处：About、Contact、表单 fallback、Footer 等）
- WhatsApp：`8615259026382`（`wa.me` 链接中的数字，出现 3 处；页面展示文本单独改）

## 本地预览

直接双击 `index.html` 用浏览器打开即可，不需要安装任何东西。
