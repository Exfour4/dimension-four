# DIMENSION FOUR / EXFOUR

Exfour 的个人作品网站，收录软件项目、原创插画和创作日志。首页以交互式海报呈现个人视觉风格，内页用统一的档案式排版组织内容。

![DIMENSION FOUR 首页，包含巨型标题、蓝色放射图形与原创角色立绘](public/assets/projects/dimension-four-home.png)

使用 React、TypeScript、Vite、React Router、Tailwind CSS、Motion 和 Lucide React。按系统设置减少动效，在线字体不可用时使用后备字体。

## 启动与构建

需要 Node.js 20.19+ 或 22.12+。在项目根目录运行：

```sh
npm ci
npm run dev
```

打开终端显示的本地地址。检查类型、生成并预览生产版本：

```sh
npm run typecheck
npm run build
npm run preview
```

## 页面

| 路径 | 内容 |
| --- | --- |
| `/` | 交互式海报、个人介绍和精选入口。支持几何碎片、圆环响应与滚动视差。 |
| `/projects`、`/projects/:slug` | DIMENSION FOUR 和 AI Desktop Pet 的项目索引及详情。支持分类、悬停和键盘聚焦预览。 |
| `/gallery` | 插画与平面设计画廊，含精选、分类筛选、时间排序和大图查看器。查看器支持键盘与触屏操作。 |
| `/universe` | 原创世界观建设页。SVG 星球缓慢漂浮，黄色卫星绕行，经过背面时被遮挡。指针靠近会倾斜轨道，点击或键盘激活可发送信号。支持暂停动效。 |
| `/journal`、`/journal/:slug` | 创作日志预览和独立文章页。首篇路径为 `/journal/static-site-launch`。 |
| `/about` | 个人介绍、技能与工具、创作记录和联系入口。 |

## 内容维护

| 内容 | 修改位置 |
| --- | --- |
| 首页精选入口 | `src/data/works.ts` |
| 开发项目 | `src/data/projects.ts`，图像放在 `public/assets/projects/` |
| 画廊作品 | `src/data/artworks.ts`，缩略图和大图放在 `public/assets/gallery/` |
| 创作日志 | `src/data/journal.ts` |
| 个人介绍数据与联系入口 | `src/data/about.ts` |
| 首页与 About 的原创角色立绘 | `public/assets/hero/character.png` |

- **项目**：保持 `id` 和 `slug` 唯一。填写概览、状态、技术栈和真实项目资料。图片填写 `src`、`alt`，可另填宽高比 `ratio`。没有公开链接时，`githubUrl` 和 `demoUrl` 保持为 `null`。
- **画廊**：分别维护 `thumbnail` 与 `fullImage`，公开资源地址从 `/assets/` 开始。按图片的实际比例填写 `displayRatio`，用 `YYYY-MM-DD` 日期填写 `createdAt`。当前精选为《Intro》，在对应条目设置 `featured: true`。查看器载入失败时会尝试回退到缩略图。
- **日志**：每条记录填写唯一 `id`、日期、分类、标题、摘要和正文段落数组。列表按日期倒序，文章详情地址中的 `slug` 对应条目的 `id`。
- **视觉素材**：`references/exfour-original-poster.png` 保存首页的原创海报参考。Universe 的星球由 `src/pages/UniversePage.tsx` 内的 SVG 绘制。

## 静态部署

### GitHub Pages

在 GitHub 仓库的 **Settings → Pages → Source** 选择 **GitHub Actions**。首次配置后，可到 **Actions** 手动运行 **Deploy to GitHub Pages**。之后推送到 `main` 会自动构建和发布。

工作流根据 Pages 地址设置公共路径，并为项目详情和日志生成独立的入口文件，确保分享链接可以直接打开或刷新。新增项目和文章只需更新数据，部署时会自动生成对应的入口。

### 其他静态服务器

运行 `npm run build`，将 `dist/` 内的文件发布到静态网站根目录。React Router 使用浏览器历史路由，需要将前端页面路径回退到 `index.html`。部署后直接打开并刷新 `/gallery`、`/projects/dimension-four` 和 `/journal/static-site-launch`，确认页面与图片均能加载。

源码、锁文件和展示素材纳入 Git。依赖目录 `node_modules/`、构建目录 `dist/` 和 TypeScript 构建缓存由本地生成。
