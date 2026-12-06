export const projectCategories = ['Web', 'Desktop / AI'] as const

export type ProjectCategory = typeof projectCategories[number]
export type ProjectStatus = '规划中' | '开发中' | '已完成' | '状态待核实'

export type ProjectImage = {
  src: string
  alt: string
  ratio?: string
}

export type Project = {
  id: string
  slug: string
  title: string
  subtitle: string
  summary: string
  category: ProjectCategory
  status: ProjectStatus
  technologies: string[]
  highlights: string[]
  architecture: { name: string; detail: string }[]
  limitations: string[]
  cover: ProjectImage | null
  screenshots: ProjectImage[]
  background: string | null
  features: string[]
  technicalDesign: string[]
  responsibilities: string[]
  challenges: string[]
  outcomes: string[]
  futurePlans: string[]
  githubUrl: string | null
  demoUrl: string | null
}

// 核对本站和 AI 桌宠源码后整理。截图、公开地址与个人经历需另外提供。
export const projects: Project[] = [
  {
    id: 'project-dimension-four',
    slug: 'dimension-four',
    title: 'DIMENSION FOUR',
    subtitle: '交互式个人作品档案',
    summary: '将软件开发与视觉创作收录在同一网站，用交互首页、作品画廊和开发档案呈现个人创作。当前持续完善内容与发布准备。',
    category: 'Web',
    status: '开发中',
    technologies: ['React', 'TypeScript', 'Vite', 'React Router', 'Tailwind CSS', 'CSS Grid / Flexbox', 'Motion', 'Lucide React'],
    highlights: ['作品筛选与看图', '受控页面转场', '鼠标与滚动交互'],
    architecture: [
      { name: '内容数据', detail: '作品、项目与个人介绍使用独立的 TypeScript 数据文件维护。' },
      { name: '页面与路由', detail: 'React 组件组织界面，React Router 管理列表与动态详情路由。' },
      { name: '交互与呈现', detail: 'Motion、SVG 与响应式 CSS 驱动动效和跨尺寸布局。' },
    ],
    limitations: ['原创世界观栏目仍在建设中。'],
    cover: {
      src: '/assets/projects/dimension-four-home.png',
      alt: 'DIMENSION FOUR 首页实景：黑蓝巨型标题、放射圆环与原创角色立绘',
      ratio: '2100 / 1315',
    },
    screenshots: [],
    background: '希望用一个可维护的网站连接绘画、代码与原创世界，让访客能够浏览作品，也能了解软件项目的实现过程。',
    features: [
      '首页提供几何碎片点击反馈、放射圆环鼠标响应，以及标题和装饰的滚动视差。',
      '画廊提供分类筛选、排序入口、桌面索引预览与作品查看器；分类和排序保存在 URL 查询参数中。',
      '作品查看器支持方向键、Esc、触屏切图、背景滚动锁定和关闭后的焦点归还。',
      '项目索引支持鼠标悬停与键盘聚焦预览，详情通过 /projects/:slug 复用统一模板。',
      'About 展示个人介绍、技能与联系方式。Journal 按日期收录开发和创作记录。',
    ],
    technicalDesign: [
      'Vite 组织构建，TypeScript 开启 strict、未使用变量检查和未使用参数检查。',
      '使用数据数组和明确的类型描述作品与项目，将内容维护与页面布局分开。',
      '路由切换采用 IDLE → COVERING → SWITCHING → REVEALING 的受控阶段，在遮罩覆盖后更新展示页面。',
      '高频指针和滚动交互使用 MotionValue、useScroll、useTransform 与 requestAnimationFrame，避免逐帧更新页面级 State。',
      '自定义 CSS 设计变量统一颜色、字体与动效，Grid / Flexbox 配合媒体查询组织布局；Tailwind CSS 通过 Vite 插件接入。',
      '作品查看器通过 Portal 挂载，使用 inert、焦点约束和事件清理处理模态交互；图片失败时提供回退。',
    ],
    responsibilities: [
      '规划网站基本架构，设计作品呈现与浏览方式。',
      '确定整体视觉构想，绘制网站使用的原创素材。',
    ],
    challenges: [
      '遮罩与路由切换的时序通过独立展示位置和动画完成回调协调，避免目标页提前出现。',
      '鼠标视差、静态旋转与滚动动效拆到不同嵌套元素，避免 transform 相互覆盖。',
      '查看器打开时限制背景操作，关闭时恢复滚动与焦点，并处理高清图片加载失败。',
    ],
    outcomes: ['首页、画廊、项目档案、创作日志及 About 已形成可浏览的作品集，内容通过独立数据文件集中维护。'],
    futurePlans: ['继续更新创作日志和画廊作品，整理原创世界观。'],
    githubUrl: null,
    demoUrl: null,
  },
  {
    id: 'project-desktop-pet',
    slug: 'ai-desktop-pet',
    title: 'AI Desktop Pet',
    subtitle: 'Windows AI 桌面宠物',
    summary: '通过可拖动的桌面角色发起自然语言对话，将 AI 回复映射为表情和气泡，并在本机保存最近的聊天记录。当前处于桌面原型阶段。',
    category: 'Desktop / AI',
    status: '开发中',
    technologies: ['Electron', 'Vue 3', 'TypeScript', 'Electron-Vite', 'Vite', 'Node.js fs', 'IPC / contextBridge', 'OpenAI-compatible API'],
    highlights: ['透明桌面窗口', '对话驱动六种状态', '本地聊天记录'],
    architecture: [
      { name: 'Vue 界面', detail: '角色、菜单、消息输入、对话记录与表情状态。' },
      { name: 'Preload 桥接', detail: 'contextBridge 暴露有限的窗口、对话与历史记录接口。' },
      { name: 'Electron 主进程', detail: '管理窗口、请求 AI 服务，并读写本地 JSON。' },
    ],
    limitations: ['角色目前采用 SVG 开发占位图；设置与皮肤入口仅有暂未开放反馈。', '当前采用非流式回复，尚无工具调用和长期记忆。', '尚未制作 Windows 安装包，公开演示待提供。'],
    cover: null,
    screenshots: [],
    background: '围绕桌面角色陪伴与自然语言交互构建 Windows 优先的应用原型，让输入、回复和角色状态在桌面窗口内形成完整流程。',
    features: [
      '透明无边框窗口置于普通窗口上方并隐藏任务栏入口；拖动时限制在屏幕可用工作区内。',
      '移动超过 7 像素才进入拖动，区分点击菜单与拖动；支持输入框和完整聊天面板按需展开。',
      '通过兼容 OpenAI 格式的 Chat Completions 接口请求回复，等待时显示 thinking，回复后切换对应表情。',
      '支持 idle、happy、sad、angry、thinking、sleepy 六种状态，约 3 秒后回到 idle，缺失素材时回退。',
      '本地 JSON 保存最近 100 条用户与桌宠消息，支持启动恢复和确认清空；发送上下文限制为最近 20 条。',
      '提供发送中状态和重复提交限制，处理超时、认证错误、非法表情及格式异常。',
    ],
    technicalDesign: [
      'Electron 主进程、preload 与 Vue 渲染进程分工，shared 目录维护跨进程消息与状态类型。',
      '启用 contextIsolation 和 sandbox，关闭渲染进程 Node.js 集成；通过 contextBridge 与有限 IPC 接口调用主进程。',
      'AI Provider 与服务接口分离；API Key 仅由主进程读取环境变量，通过原生 fetch 发起请求，超时设为 30 秒。',
      '主进程校验消息角色、条数及长度；回复解析校验 JSON，非法 emotion 回退 idle，并尽量恢复可用回复。',
      '聊天记录保存在 userData 下，仅写入角色、内容与时间戳；文件损坏或读写失败时提供回退。',
    ],
    responsibilities: ['规划桌宠的基本架构与交互构想。', '负责项目的视觉构想与素材绘制。'],
    challenges: ['通过拖动阈值和工作区边界计算，协调点击菜单与桌面窗口移动。', '将凭据和网络请求保留在主进程，对 IPC 输入及模型输出做运行时校验。', '区分本地历史保留量与模型上下文长度，兼顾重启恢复和请求规模。'],
    outcomes: ['源码已包含桌面窗口、AI 请求、表情反馈与本地聊天记录流程，当前为持续开发的原型。', '工程提供类型检查和构建命令；实际模型回复取决于所配置服务，发布包和演示资料仍待补齐。'],
    futurePlans: ['接入正式角色素材，并完善设置与皮肤功能。', '制作 Windows 安装包，验证安装、启动和退出流程。', '补录真实对话、网络异常、重启恢复与清空记录的运行验证。'],
    githubUrl: null,
    demoUrl: null,
  },
]

export function getProjectBySlug(slug: string | undefined) {
  return projects.find((project) => project.slug === slug)
}
