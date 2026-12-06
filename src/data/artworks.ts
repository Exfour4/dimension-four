export const artworkCategories = ['原创插画', '同人作品', '平面设计', '委托作品'] as const

export type ArtworkCategory = (typeof artworkCategories)[number]
export type GalleryCategory = '全部' | ArtworkCategory

export type Artwork = {
  id: string
  slug: string
  title: string
  category: ArtworkCategory
  year: number | null
  createdAt: string | null
  thumbnail: string | null
  fullImage: string | null
  description: string
  tags: string[]
  featured: boolean
  displayRatio: string
  displayOrder: number
  demo: boolean
}

// Add real works here after the artist supplies titles, dates and image assets.
export const artworks: Artwork[] = [
  {
    id: 'work-01',
    slug: 'work-01',
    title: 'Intro',
    category: '原创插画',
    year: 2025,
    createdAt: '2025-11-18',
    thumbnail: '/assets/gallery/work-01-thumb.webp',
    fullImage: '/assets/gallery/work-01-full.png',
    description: '大一时的灵光一现',
    tags: [],
    featured: true,
    displayRatio: '16 / 9',
    displayOrder: 1,
    demo: false,
  },
  {
    id: 'work-02',
    slug: 'work-02',
    title: '圣诞节',
    category: '原创插画',
    year: 2025,
    createdAt: '2025-12-23',
    thumbnail: '/assets/gallery/圣诞节.webp',
    fullImage: '/assets/gallery/圣诞节.png',
    description: '以圣诞节为主题绘制的原创插画。',
    tags: [],
    featured: false,
    displayRatio: '16 / 9',
    displayOrder: 2,
    demo: false,
  },
  {
    id: 'work-03',
    slug: 'work-03',
    title: '海报01',
    category: '委托作品',
    year: 2026,
    createdAt: '2026-07-12',
    thumbnail: '/assets/gallery/立绘_海报.webp',
    fullImage: '/assets/gallery/立绘_海报.jpg',
    description: '围绕角色立绘进行排版的委托海报。',
    tags: [],
    featured: false,
    displayRatio: '3 / 4',
    displayOrder: 3,
    demo: false,
  },
  {
    id: 'work-04',
    slug: 'work-04',
    title: '海报02',
    category: '平面设计',
    year: 2025,
    createdAt: '2025-09-15',
    thumbnail: '/assets/gallery/海报_画板 1.webp',
    fullImage: '/assets/gallery/海报_画板 1.png',
    description: '为社团制作的平面海报，尝试用排版组织画面与信息。',
    tags: [],
    featured: false,
    displayRatio: '3 / 4',
    displayOrder: 4,
    demo: false,
  },
]

// Layout-only entries. These are deliberately labelled DEMO and contain no invented artwork.
export const demoArtworks: Artwork[] = [
  { id: 'demo-01', slug: 'demo-01', title: '精选图像位', category: '原创插画', year: null, createdAt: null, thumbnail: null, fullImage: null, description: 'DEMO 占位：等待上传精选原创插画。', tags: ['DEMO'], featured: true, displayRatio: '7 / 5', displayOrder: 7, demo: true },
  { id: 'demo-02', slug: 'demo-02', title: '作品图像位 02', category: '同人作品', year: null, createdAt: null, thumbnail: null, fullImage: null, description: 'DEMO 占位：等待上传同人作品。', tags: ['DEMO'], featured: false, displayRatio: '4 / 5', displayOrder: 6, demo: true },
  { id: 'demo-03', slug: 'demo-03', title: '作品图像位 03', category: '平面设计', year: null, createdAt: null, thumbnail: null, fullImage: null, description: 'DEMO 占位：等待上传平面设计作品。', tags: ['DEMO'], featured: false, displayRatio: '5 / 4', displayOrder: 5, demo: true },
  { id: 'demo-04', slug: 'demo-04', title: '作品图像位 04', category: '原创插画', year: null, createdAt: null, thumbnail: null, fullImage: null, description: 'DEMO 占位：等待上传原创插画。', tags: ['DEMO'], featured: false, displayRatio: '4 / 5', displayOrder: 4, demo: true },
  { id: 'demo-05', slug: 'demo-05', title: '作品图像位 05', category: '委托作品', year: null, createdAt: null, thumbnail: null, fullImage: null, description: 'DEMO 占位：等待上传可公开的委托作品。', tags: ['DEMO'], featured: false, displayRatio: '4 / 5', displayOrder: 3, demo: true },
  { id: 'demo-06', slug: 'demo-06', title: '作品图像位 06', category: '平面设计', year: null, createdAt: null, thumbnail: null, fullImage: null, description: 'DEMO 占位：等待上传平面设计作品。', tags: ['DEMO'], featured: false, displayRatio: '1 / 1', displayOrder: 2, demo: true },
  { id: 'demo-07', slug: 'demo-07', title: '作品图像位 07', category: '同人作品', year: null, createdAt: null, thumbnail: null, fullImage: null, description: 'DEMO 占位：等待上传同人作品。', tags: ['DEMO'], featured: false, displayRatio: '4 / 5', displayOrder: 1, demo: true },
]
