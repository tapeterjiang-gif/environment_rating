# 环境评级指南网页

面向用户、设计师和第三方开发者的静态网页，包含：

- `dist/index.html`：评级方法、整体规则和评级依据
- `dist/indicators.html`：环境指标解读，包含各参数分档图示与读数说明
- `dist/design.html`：设计参考，提供可切换的读数示例、SVG 下载、颜色值、19 项标准与参考资料的名称/简介/组织，以及 20 项指标简介与分档建议
- `dist/developer.html`：开发参考，提供平台选择、CO₂ 示例、评级输入、文案与配色映射、下载和许可说明
- `dist/colors.html`：旧颜色说明链接的兼容跳转页，转至设计参考



页眉采用[青萍品牌规范](https://tapeterjiang-gif.github.io/qingping-brand/)的青萍蓝 SVG 字标（`#073B53`，宽 80 px、按原比例显示），浏览器图标采用同源约 20% 圆角的 SVG favicon。两项素材均随页面本地提供；ICO 保留为兼容回退。

指标简介与分档文案来自根目录 `content/`。更新六种语言的源文件后，执行 `node scripts/generate-copy.mjs`；生成器根据首页和指标解读页的 `data-copy-key` 生成 `dist/guide-copy.js`，同步生成设计参考页的文案板块和 `dist/rating-copy.js`。详见[跨平台文案资源](../content/README.md)。

室内外颗粒物的标准切换互相独立。修改分档图时只编辑 `indicators.html` 的 `SHARED PM` 区域，运行 `node scripts/generate-copy.mjs` 同步室外区域。

设计参考的读数示例由 `scripts/preview-standards.mjs` 在生成开发参考时调用 `web/dist` 计算多标准分档和时段数据。切换标准时，单位和时段相同则沿用当前示例读数，否则使用新标准的示例。AQI 合并为一个入口，按标准切换对应文案。单一标准的示例保留在 `dist/reference.js`。修改算法后先重新构建 Web 包，再生成网页。网页仍可离线打开。

两页共用的六语言说明位于 `site/reference.json`，顺序为简中、繁中、英、日、德、俄。平台代码示例由开发参考生成器维护。`content/README.md` 与 `content/guides/` 保留维护流程，随完整文案包发布。更新后运行 `node scripts/generate-developer-page.mjs`；使用 `--check` 检查网页是否同步。

开发参考页的下载文件位于 `dist/downloads/`，随 GitHub Pages 一起静态发布。更新顺序：生成文案 → `node scripts/package-copy.mjs` → 生成开发参考页。打包脚本支持 `--check`，下载清单 `index.json` 记录文件大小、SHA-256 和包内文件列表。

发布前运行 `node scripts/version-site-assets.mjs`，为各页面引用的 CSS 和 JavaScript 添加基于内容的版本号，避免新版页面使用缓存中的旧资源。GitHub Pages 部署流程也会自动执行。

网页检查入口统一在项目根目录 `scripts/check-site.mjs`，运行 `node scripts/check-site.mjs`。评级标准和颜色说明原文位于 `docs/`。

设计参考页的温度、相对湿度支持 SVG 预览，所有图标在图标资源区顶部统一打包下载，文件位于 `assets/icons/dany2/`，网站副本位于 `site/dist/assets/icons/dany2/`（路径均相对于项目根目录）。SVG 使用真实路径与 currentColor，不内嵌 PNG。

设计参考的噪声图标位于 `assets/icons/custom/noise.svg`，采用七根等宽圆头短线，以高低交错表达声波波动，提供 SVG 预览与下载。

设计参考页中，温度、相对湿度、噪声、AQI、紫外线和四种气体分子式为自定义 SVG，其余图标统一采用 Material Symbols Rounded，所有平台使用同一 SVG 资源，不再列出 Apple SF Symbols 选项。

首页、指标解读和设计参考使用同一个 AQI 图标。下载包的 `icons.json` 将 `aqi_hj` 和 `aqi_epa` 都指向 `icons/custom/aqi.svg`。图标使用固定的清风青识别色，读数示例中的等级标签随分档变化。

设计资源由 `scripts/design-assets.mjs` 读取设计参考的图标路径（data-icon-src）、配色表和 `content/manifest.json` 生成。图标、识别色和色表用 `data-metric` 标记指标，分档行用 `data-rating` 标记等级。室内外温度、相对湿度、PM2.5 和 PM10 各自共用图标和识别色。室外指标均导出图标、识别色、浅色背景和分档色。除共用图标的 `aqi` 外，均使用清单中的 ID，调整展示顺序无需修改打包脚本。运行 `node scripts/package-copy.mjs` 更新 `icons.zip`、`design.zip`、`colors.json`、`colors.css` 和 `design-index.json`，再生成开发参考及资源版本号。
