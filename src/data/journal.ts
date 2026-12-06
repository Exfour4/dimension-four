type JournalEntry = {
  id: string
  date: string
  category: string
  title: string
  excerpt: string
  body: string[]
}

export const journalEntries: JournalEntry[] = [
  {
    id: 'static-site-launch',
    date: '2026-12-07',
    category: '网站开发',
    title: '网页静态部署成功！',
    excerpt: '记录 DIMENSION FOUR 第一次静态部署。',
    body: ['后续持续更新博客。'],
  },
]
