export type SelectedWork = {
  id: string
  number: string
  title: string
  chinese: string
  summary: string
  category: string
  status: string
  to: string
}

export const selectedWorks: SelectedWork[] = [
  {
    id: 'desktop-pet',
    number: '01',
    title: 'AI Desktop Pet',
    chinese: '桌面角色交互项目',
    summary: 'Electron 与 Vue 3 桌面原型，支持 AI 对话、角色表情和本地聊天记录。',
    category: '软件项目',
    status: '开发中',
    to: '/projects/ai-desktop-pet',
  },
  {
    id: 'dimension-four',
    number: '02',
    title: 'DIMENSION FOUR',
    chinese: '交互式个人作品档案',
    summary: 'React 与 TypeScript 驱动的个人网站，连接开发项目和视觉创作。',
    category: '软件项目',
    status: '开发中',
    to: '/projects/dimension-four',
  },
  {
    id: 'gallery',
    number: '03',
    title: 'Illustration Gallery',
    chinese: '插画与视觉作品',
    summary: '收录原创插画、平面设计与委托作品。',
    category: '插画栏目',
    status: '画廊已开放',
    to: '/gallery',
  },
  {
    id: 'universe',
    number: '04',
    title: 'Original Universe',
    chinese: '原创角色与世界观',
    summary: '角色设定与世界观档案正在整理。',
    category: '原创世界观',
    status: '建设中',
    to: '/universe',
  },
]
