# Web IMKit Quick Demo（Vite + Vue）

基于 Vite + Vue 3 + TypeScript 的 Web IMKit 快速体验项目。

## 使用方式

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

打开浏览器访问终端提示的地址，填入 App Key 和 Token，点击「连接」即可看到聊天界面。

## 获取 Token

前往融云控制台「北极星」开发者工具箱 > IM Server API 调试 > 用户服务 > 获取 Token。

## 关键配置

- `vite.config.ts` 中已配置 `isCustomElement`，识别 `rc-` 前缀的 Web Components
- Hooks 使用最简实现（返回 ID 作为名称），实际项目中需替换为真实用户/群组信息接口
