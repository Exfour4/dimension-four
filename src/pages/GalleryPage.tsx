import { useEffect, useMemo, useState } from 'react'
import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useSearchParams } from 'react-router-dom'
import { assetUrl } from '../assetUrl'
import ArtworkViewer from '../components/ArtworkViewer'
import { artworks, demoArtworks, type Artwork, type GalleryCategory } from '../data/artworks'
import '../gallery.css'

type SortOrder = 'newest' | 'oldest'
type ImageVariant = 'featured' | 'card' | 'preview'

const categories: { label: GalleryCategory; key: string }[] = [
  { label: '全部', key: 'all' },
  { label: '原创插画', key: 'original' },
  { label: '同人作品', key: 'fan' },
  { label: '平面设计', key: 'design' },
  { label: '委托作品', key: 'commission' },
]

function useDesktopGallery() {
  const [desktop, setDesktop] = useState(() => window.matchMedia('(min-width: 821px)').matches)
  useEffect(() => {
    const query = window.matchMedia('(min-width: 821px)')
    const update = () => setDesktop(query.matches)
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])
  return desktop
}

function ArtworkImage({ artwork, variant }: { artwork: Artwork; variant: ImageVariant }) {
  const [loaded, setLoaded] = useState(false)
  const [failed, setFailed] = useState(false)
  const image = artwork.thumbnail
  const className = `gallery-image gallery-image--${variant}`

  if (!image || failed) {
    return <div className={`${className} gallery-image--empty`} style={variant === 'preview' ? undefined : { aspectRatio: artwork.displayRatio }} role="img" aria-label={`${artwork.title}：${artwork.demo ? 'DEMO 图像占位，作品待上传' : '图片暂时无法显示'}`}>
      <span className="gallery-placeholder-cross" aria-hidden="true">+</span>
      <div className="gallery-placeholder-copy" aria-hidden="true">
        <span>{artwork.demo ? 'DEMO / IMAGE SLOT' : 'IMAGE UNAVAILABLE'}</span>
        <strong>{artwork.demo ? '作品图像待上传' : '图片暂时无法显示'}</strong>
        <span>{artwork.id.toUpperCase()}</span>
      </div>
      <span className="gallery-placeholder-rule" aria-hidden="true" />
    </div>
  }

  return <div className={`${className} gallery-image--loaded${loaded ? ' is-ready' : ' is-pending'}`} style={variant === 'preview' ? undefined : { aspectRatio: artwork.displayRatio }}>
    {!loaded && <span className="gallery-image-loading" role="status">图像载入中</span>}
    <img src={assetUrl(image)} alt={artwork.title} loading={variant === 'card' ? 'lazy' : 'eager'} decoding="async" onLoad={() => setLoaded(true)} onError={() => setFailed(true)} />
  </div>
}

function sortArtworks(items: Artwork[], sortOrder: SortOrder) {
  const direction = sortOrder === 'newest' ? -1 : 1
  return [...items].sort((a, b) => {
    if (a.createdAt && !b.createdAt) return -1
    if (!a.createdAt && b.createdAt) return 1
    if (a.createdAt && b.createdAt) {
      const byDate = a.createdAt.localeCompare(b.createdAt)
      if (byDate !== 0) return byDate * direction
    }
    return (a.displayOrder - b.displayOrder) * direction
  })
}

function ArtworkIndex({ items, reducedMotion, onOpen }: { items: Artwork[]; reducedMotion: boolean; onOpen: (artwork: Artwork, opener: HTMLElement) => void }) {
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const selected = items.find((item) => item.id === selectedId) ?? items[0]
  if (!selected) return null

  return <div className="gallery-index" aria-label="作品索引与预览">
    <div className="gallery-index-list">
      <div className="gallery-index-heading"><span>ARTWORK INDEX</span><h3>作品索引</h3><p>经过或聚焦条目，查看档案预览。</p></div>
      <div className="gallery-index-items">
        {items.map((artwork, index) => <button key={artwork.id} type="button" className={`gallery-index-item${selected.id === artwork.id ? ' is-selected' : ''}`} aria-pressed={selected.id === artwork.id} onMouseEnter={() => setSelectedId(artwork.id)} onFocus={() => setSelectedId(artwork.id)} onClick={() => setSelectedId(artwork.id)}>
          <span className="gallery-index-number">{String(index + 1).padStart(2, '0')}</span><span className="gallery-index-name">{artwork.title}</span><span className="gallery-index-category">{artwork.category}</span><ArrowUpRight size={17} aria-hidden="true" />
        </button>)}
      </div>
    </div>
    <div className="gallery-index-preview">
      <span className="gallery-visually-hidden" role="status">{selected.title}。{selected.description}</span>
      <div className="gallery-index-preview-window">
        <AnimatePresence initial={false}>
          <motion.div key={selected.id} className="gallery-index-preview-pane" initial={reducedMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={reducedMotion ? undefined : { opacity: 0 }} transition={{ duration: reducedMotion ? 0 : .2 }}>
            <div className="gallery-index-preview-media"><ArtworkImage artwork={selected} variant="preview" /></div>
            <div className="gallery-index-preview-caption"><div><span>{selected.demo ? 'DEMO / PREVIEW' : `${selected.category}${selected.year ? ` / ${selected.year}` : ''}`}</span><h4>{selected.title}</h4><p>{selected.description}</p></div><button type="button" className="gallery-index-preview-open" aria-label={`打开${selected.title}作品查看器`} onClick={(event) => onOpen(selected, event.currentTarget)}><ArrowUpRight size={20} aria-hidden="true" /></button></div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  </div>
}

function ArtworkCard({ artwork, index, onOpen, reducedMotion }: { artwork: Artwork; index: number; onOpen: (opener: HTMLElement) => void; reducedMotion: boolean }) {
  return <motion.article className="gallery-artwork" id={`artwork-${artwork.slug}`} layout={!reducedMotion} initial={reducedMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={reducedMotion ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, y: -8, transition: { duration: .18 } }} transition={reducedMotion ? { duration: 0 } : { layout: { duration: .32, ease: [.22, 1, .36, 1] }, opacity: { duration: .2 }, y: { duration: .2 } }}>
    <button type="button" className="gallery-artwork-visual" aria-label={`打开${artwork.title}作品查看器`} onClick={(event) => onOpen(event.currentTarget)}>
      <ArtworkImage artwork={artwork} variant="card" />
      <span className="gallery-hover-overlay" aria-hidden="true"><span className="gallery-hover-label">VIEW / ARCHIVE</span><strong>{artwork.title}</strong><span>{artwork.category}{artwork.year ? ` / ${artwork.year}` : ''}</span></span>
      <span className="gallery-hover-corner gallery-hover-corner--top" aria-hidden="true" /><span className="gallery-hover-corner gallery-hover-corner--bottom" aria-hidden="true" />
      <span className="gallery-card-tap-hint" aria-hidden="true">打开作品 ↗</span>
    </button>
    <div className="gallery-artwork-meta"><div><span className="gallery-artwork-number">{String(index + 1).padStart(2, '0')} / {artwork.demo ? 'DEMO' : 'ARTWORK'}</span><h3>{artwork.title}</h3></div><span className="gallery-artwork-category">{artwork.category}{artwork.year ? ` · ${artwork.year}` : ''}</span></div>
  </motion.article>
}

export default function GalleryPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [viewerSession, setViewerSession] = useState<{ items: Artwork[]; index: number; opener: HTMLElement } | null>(null)
  const reducedMotion = Boolean(useReducedMotion())
  const desktop = useDesktopGallery()
  const category = categories.find((item) => item.key === searchParams.get('category'))?.label ?? '全部'
  const sortOrder: SortOrder = searchParams.get('sort') === 'oldest' ? 'oldest' : 'newest'
  const hasRealArtwork = artworks.length > 0
  const entries = hasRealArtwork ? artworks : demoArtworks
  const featured = entries.find((item) => item.featured) ?? entries[0]
  const visible = useMemo(() => sortArtworks(entries.filter((item) => category === '全部' || item.category === category), sortOrder), [category, entries, sortOrder])
  const reduceGridMotion = reducedMotion || visible.length > 40

  function updateQuery(nextCategory: GalleryCategory, nextSort: SortOrder) {
    const next = new URLSearchParams(searchParams)
    const categoryKey = categories.find((item) => item.label === nextCategory)?.key ?? 'all'
    if (categoryKey === 'all') next.delete('category')
    else next.set('category', categoryKey)
    if (nextSort === 'newest') next.delete('sort')
    else next.set('sort', nextSort)
    setSearchParams(next, { replace: true, preventScrollReset: true })
  }

  function chooseCategory(nextCategory: GalleryCategory) {
    updateQuery(nextCategory, sortOrder)
  }

  function openViewer(artwork: Artwork, items: Artwork[], opener: HTMLElement) {
    const index = items.findIndex((item) => item.id === artwork.id)
    if (index >= 0) setViewerSession({ items, index, opener })
  }

  return <main className="gallery-page" id="main-content" tabIndex={-1}>
    <div className="gallery-inner">
      <header className="gallery-header">
        <div className="gallery-header-title">
          <span className="gallery-eyebrow">ART ARCHIVE <span aria-hidden="true">/</span> 视觉作品档案馆</span>
          <h1>ARTWORKS<span>.</span></h1>
        </div>
        <div className="gallery-header-intro">
          <span className="gallery-header-index">02 / VISUAL PRACTICE</span>
          <h2>视觉作品档案馆</h2>
          <p>{hasRealArtwork ? '这里收录我的原创插画、平面设计与委托作品。' : '作品资料正在整理，下方的示例条目用于展示画廊布局。'}</p>
        </div>
      </header>

      {featured && <section className="gallery-featured" aria-labelledby="featured-title">
        <div className="gallery-featured-image"><button type="button" className="gallery-featured-open" aria-label={`打开${featured.title}作品查看器`} onClick={(event) => openViewer(featured, sortArtworks(entries, sortOrder), event.currentTarget)}><ArtworkImage artwork={featured} variant="featured" /><span aria-hidden="true">VIEW ARTWORK <ArrowUpRight size={18} /></span></button></div>
        <div className="gallery-featured-info">
          <span className="gallery-section-number">01 / FEATURED ARTWORK</span>
          <div>
            <span className="gallery-status">{featured.demo ? 'DEMO · 作品待上传' : '精选作品'}</span>
            <h2 id="featured-title">{featured.title}</h2>
            <p>{featured.description}</p>
          </div>
          <div className="gallery-featured-bottom">
            <span>{featured.category}{featured.year ? ` / ${featured.year}` : ''}</span>
            <a href="#gallery-collection">浏览作品列表 <ArrowDownRight size={20} aria-hidden="true" /></a>
          </div>
        </div>
      </section>}

      <section className="gallery-archive" id="gallery-collection" aria-labelledby="gallery-archive-title">
        <div className="gallery-archive-heading">
          <div><span className="gallery-section-number">02 / COLLECTION</span><h2 id="gallery-archive-title">作品目录<span>.</span></h2></div>
          <p>按创作类型浏览，寻找你感兴趣的画面。</p>
        </div>

        <div className="gallery-controls">
          <div className="gallery-filters" role="group" aria-label="按作品类别筛选">
            {categories.map((item) => <button key={item.key} type="button" className={category === item.label ? 'is-active' : ''} aria-pressed={category === item.label} onClick={() => chooseCategory(item.label)}>{item.label}</button>)}
          </div>
          <div className="gallery-sort"><label htmlFor="gallery-sort-select">排序</label><select id="gallery-sort-select" value={sortOrder} onChange={(event) => updateQuery(category, event.target.value as SortOrder)}><option value="newest">最新优先</option><option value="oldest">最早优先</option></select></div>
        </div>
        <div className="gallery-results" role="status" aria-live="polite"><span>显示 {visible.length} / {entries.length} {hasRealArtwork ? '件作品' : '个 DEMO 槽位'}</span>{!hasRealArtwork && <span>DEMO 按编号模拟排序，不代表作品日期。</span>}</div>

        {desktop && visible.length > 0 && <ArtworkIndex items={visible} reducedMotion={reducedMotion} onOpen={(artwork, opener) => openViewer(artwork, visible, opener)} />}

        {visible.length > 0 ? <motion.div className={`gallery-grid${category === '全部' ? '' : ' is-filtered'}`} layout={!reduceGridMotion}>
          <AnimatePresence initial={false} mode="popLayout">
            {visible.map((artwork, index) => <ArtworkCard key={artwork.id} artwork={artwork} index={index} onOpen={(opener) => openViewer(artwork, visible, opener)} reducedMotion={reduceGridMotion} />)}
          </AnimatePresence>
        </motion.div> : <div className="gallery-empty"><strong>这一类别暂时没有作品。</strong><p>可以切换类别，查看其他画廊条目。</p><button type="button" onClick={() => chooseCategory('全部')}>查看全部 <ArrowUpRight size={18} aria-hidden="true" /></button></div>}
      </section>
    </div>
    {viewerSession && <ArtworkViewer items={viewerSession.items} initialIndex={viewerSession.index} returnFocusTo={viewerSession.opener} onClose={() => setViewerSession(null)} />}
  </main>
}
