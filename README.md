# 工科数学分析公式编辑器

基于 Vite + React + TypeScript 的静态网站，使用 [MathLive](https://cortexjs.io/mathlive/) 编辑公式，使用 MathLive / [Temml](https://temml.org/) 生成 MathML，便于粘贴到 Microsoft Word。

## 环境要求

- [Node.js](https://nodejs.org/) 18+（含 npm）

## 本地运行

```bash
cd d:\math
npm install
npm run dev
```

在浏览器中打开终端提示的本地地址（一般为 `http://localhost:5173`）。**请勿用 `file://` 打开构建产物**，剪贴板 API 需要安全上下文（`https` 或 `localhost`）。

## 构建

```bash
npm run build
npm run preview
```

或直接执行 `npm run preview`：会通过 npm 的 `prepreview` 钩子**先自动执行 `build`**，再启动预览（无需事先手动生成 `dist`）。

`dist/` 可部署到任意静态站点托管。

## 复制到 Word

1. **复制（Word / MathML）**（推荐先试）  
   将含 MathML 的简单 HTML 文档与纯 LaTeX 一并写入剪贴板（不再附带 CF_HTML 头，避免公式前出现 `Version:0.9…` 等字符）。在 Word 中 **Ctrl+V** 粘贴，通常可得到可编辑公式。

2. **复制纯 LaTeX**  
   适用于 MathML 粘贴不理想时。在 Word 中：**插入 → 公式**，在公式工具中选择 **LaTeX**，再粘贴。

3. 若浏览器不允许富文本剪贴板，应用会自动降级为仅复制 LaTeX，并给出提示。

## 在 Windows + Word 上自测建议

- 用 Edge 或 Chrome 测试二重积分、三重积分、矩阵、分段函数各一例。  
- 若 MathML 粘贴为纯文本或乱码：换用「复制纯 LaTeX」路径，或检查 Word 是否为较新版本（对公式 LaTeX 支持更好）。

## 自动保存

编辑内容会 debounce 写入浏览器 `localStorage`（键名：`engineering-math-editor-latex`），刷新后可恢复。
