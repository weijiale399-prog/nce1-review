# 前端代码保护模板（Strong）

本目录是可复用的 HTML + CSS + JavaScript 生产构建模板，不会改变仓库现有网页。

## 使用

```bash
cd protection-kit
npm install
npm run dev
npm run build
npm run preview
```

开发源文件放在本目录（`index.html`、`src/`）。生产构建输出到 `dist/`。

## 保护内容

- Vite 将入口及模块打包。
- Terser 压缩 JavaScript 并移除注释。
- JavaScript Obfuscator 对生产 JS chunk 做标识符及字符串混淆。
- CSS 由 Vite 压缩。
- 不生成 Source Map。
- `dist/` 是发布目录；源文件保留在开发目录。

## 重要边界

前端必须向浏览器发送可执行代码，因此混淆不能阻止有经验的人分析运行逻辑，也不能保护放在前端的密钥。API 密钥、私有令牌、数据库凭据和真正需要保密的算法必须放在服务端。

混淆可能影响依赖函数名、反射、动态属性访问或第三方脚本的代码。新增配置后要先完整测试所有交互、语音、数据请求和移动端布局，再发布。若某段代码出现问题，可先把该模块排除在混淆之外，而不是盲目提高混淆强度。

## GitHub Pages

GitHub Pages 应发布构建产物 `dist/`，而不是直接发布源码目录。若使用 GitHub Actions，需要在仓库 Pages 设置中将 Source 设为 GitHub Actions，并配置部署工作流。当前模板不会自动更改仓库 Pages 设置或覆盖现有站点。

## 应用于现有网页

不要直接把整仓库所有 HTML 一次性迁入 Vite：部分旧页面可能依赖相对路径、CDN、JSON 文件或内联脚本。应按站点逐页迁移并验证路径和交互，再切换发布目录。
