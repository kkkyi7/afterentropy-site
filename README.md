# Afterentropy (`afterentropy.win`)

KIzty / Zenthy 的个人主页、作品集、在线交互实验室与深度专栏。

- **线上地址**：https://afterentropy.win
- **技术栈**：Astro 5（纯静态构建）+ Cloudflare Workers Static Assets + 同源边缘缓存媒体代理
- **在线实验室**：
  - `/demos/aps-replay/` — APS 有限产能排程交互式回放器（脱敏模拟工厂）
  - `/demos/pmo-viewer/` — 离线 PMO 项目计划与甘特图工作台（源自 `kkkyi7/pmo-offline`）

## 本地开发

```bash
npm install
npm run dev
npm run build
```

## 部署到 Cloudflare Workers

```bash
npm run build
cf deploy
```
