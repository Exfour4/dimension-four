import { artworks } from './artworks'

export type AboutDirection = {
  number: string
  english: string
  title: string
  description: string
  to: string
  action: string
  status: string
}

export const aboutDirections: AboutDirection[] = [
  {
    number: '01',
    english: 'FRONTEND / INTERACTION',
    title: '前端与交互开发',
    description: '学习用清晰的结构、响应式布局与适度动效，将想法做成可以使用的网页体验。',
    to: '/projects',
    action: '查看开发档案',
    status: '项目档案已开放',
  },
  {
    number: '02',
    english: 'ILLUSTRATION / GRAPHIC DESIGN',
    title: '插画与平面设计',
    description: '用角色、画面和排版探索属于自己的视觉语言；已有作品收录在画廊。',
    to: '/gallery',
    action: '浏览视觉作品',
    status: '画廊已开放',
  },
  {
    number: '03',
    english: 'INDEPENDENT GAMES',
    title: '独立游戏开发',
    description: '关注角色与世界如何通过程序变成可体验的故事，目前仍在探索与整理。',
    to: '/universe',
    action: '查看原创世界',
    status: '建设中',
  },
]

export type AboutSkill = {
  name: string
  status: '基础' | '项目采用' | '创作工具'
}

export type AboutSkillGroup = {
  number: string
  english: string
  title: string
  description: string
  skills: AboutSkill[]
}

export const aboutSkillGroups: AboutSkillGroup[] = [
  {
    number: 'A',
    english: 'WEB FOUNDATIONS',
    title: '网页基础',
    description: '编写页面结构、样式与浏览器交互。',
    skills: [
      { name: 'HTML', status: '基础' },
      { name: 'CSS', status: '基础' },
      { name: 'JavaScript', status: '基础' },
    ],
  },
  {
    number: 'B',
    english: 'SITE WORKFLOW',
    title: '本站采用的工具',
    description: '用于 DIMENSION FOUR 的组件、路由、样式与动效。',
    skills: [
      { name: 'React / TypeScript', status: '项目采用' },
      { name: 'Vite / React Router', status: '项目采用' },
      { name: 'Tailwind CSS / Motion', status: '项目采用' },
    ],
  },
  {
    number: 'C',
    english: 'VISUAL PRACTICE',
    title: '视觉创作',
    description: '用于插画、平面设计、动效与界面设计。',
    skills: [
      { name: 'Photoshop / Illustrator', status: '创作工具' },
      { name: 'Clip Studio Paint / SAI2', status: '创作工具' },
      { name: 'After Effects', status: '创作工具' },
      { name: 'Figma', status: '基础' },
    ],
  },
]

export type AboutExperience = {
  date: string
  dateTime: string | null
  title: string
  category: string
  description: string
  status: string
  to: string
  action: string
}

const firstArtwork = artworks.find((artwork) => !artwork.demo)

export const aboutExperiences: AboutExperience[] = [
  {
    date: '2026.10',
    dateTime: '2026-10',
    title: 'DIMENSION FOUR / EXFOUR',
    category: '个人网站',
    description: '着手设计网站的基本架构、视觉概念，并绘制原创素材。',
    status: '持续完善中',
    to: '/projects/dimension-four',
    action: '查看项目',
  },
  ...(firstArtwork ? [{
    date: firstArtwork.year ? String(firstArtwork.year) : '时间待补充',
    dateTime: firstArtwork.year ? String(firstArtwork.year) : null,
    title: firstArtwork.title,
    category: firstArtwork.category,
    description: firstArtwork.description,
    status: '作品已收录',
    to: '/gallery',
    action: '进入画廊',
  }] : []),
]

export type AboutContact = {
  label: string
  detail: string
  to: string
  action: string
  kind: 'external' | 'email' | 'internal'
}

export const aboutContacts: AboutContact[] = [
  { label: 'GitHub', detail: 'Exfour4', to: 'https://github.com/Exfour4', action: '查看 GitHub', kind: 'external' },
  { label: '邮箱', detail: 'exfou4@gmail.com', to: 'mailto:exfou4@gmail.com', action: '发送邮件', kind: 'email' },
  { label: '作品集', detail: '视觉作品档案馆', to: '/gallery', action: '浏览画廊', kind: 'internal' },
]
