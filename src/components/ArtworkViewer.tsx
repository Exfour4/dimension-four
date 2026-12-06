import { useEffect, useRef, useState, type TouchEvent } from 'react'
import { createPortal } from 'react-dom'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { assetUrl } from '../assetUrl'
import type { Artwork } from '../data/artworks'

type ArtworkViewerProps = {
  items: Artwork[]
  initialIndex: number
  returnFocusTo: HTMLElement | null
  onClose: () => void
}

function ViewerImage({ artwork, onReady }: { artwork: Artwork; onReady: () => void }) {
  const [source, setSource] = useState(artwork.fullImage ?? artwork.thumbnail)
  const [status, setStatus] = useState<'loading' | 'ready' | 'failed'>(source ? 'loading' : 'failed')
  const [longImage, setLongImage] = useState(false)

  function handleError() {
    if (source === artwork.fullImage && artwork.thumbnail && artwork.thumbnail !== source) {
      setSource(artwork.thumbnail)
      setStatus('loading')
      return
    }
    setStatus('failed')
  }

  if (!source || status === 'failed') {
    return <div className="gallery-viewer-fallback" role="img" aria-label={`${artwork.title}：${artwork.demo ? 'DEMO 作品图像待上传' : '图片暂时无法显示'}`}>
      <span aria-hidden="true">+</span>
      <strong>{artwork.demo ? '作品图像待上传' : '图片暂时无法显示'}</strong>
      <small>{artwork.demo ? 'DEMO / ARTWORK SLOT' : 'IMAGE UNAVAILABLE'}</small>
    </div>
  }

  return <>
    {status === 'loading' && <div className="gallery-viewer-loading" role="status">正在加载作品图像…</div>}
    <img className={`gallery-viewer-image${longImage ? ' is-long' : ''}${status === 'ready' ? ' is-ready' : ''}`} src={assetUrl(source)} alt={artwork.title} decoding="async" onLoad={(event) => {
      setLongImage(event.currentTarget.naturalHeight > event.currentTarget.naturalWidth * 1.8)
      setStatus('ready')
      onReady()
    }} onError={handleError} />
    {status === 'ready' && source !== artwork.fullImage && <span className="gallery-viewer-quality">高清图暂不可用，当前显示缩略图</span>}
  </>
}

export default function ArtworkViewer({ items, initialIndex, returnFocusTo, onClose }: ArtworkViewerProps) {
  const [index, setIndex] = useState(initialIndex)
  const [readyId, setReadyId] = useState<string | null>(null)
  const reducedMotion = Boolean(useReducedMotion())
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const mediaRef = useRef<HTMLDivElement>(null)
  const touchStart = useRef<{ x: number; y: number } | null>(null)
  const artwork = items[index]

  useEffect(() => {
    const shell = document.querySelector<HTMLElement>('.app-shell')
    const wasInert = shell?.inert ?? false
    const previousBodyOverflow = document.body.style.overflow
    const previousRootOverflow = document.documentElement.style.overflow
    const previousPadding = document.body.style.paddingRight
    const scrollY = window.scrollY
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth

    if (shell) shell.inert = true
    document.body.style.overflow = 'hidden'
    document.documentElement.style.overflow = 'hidden'
    if (scrollbarWidth > 0) document.body.style.paddingRight = `${scrollbarWidth}px`
    const focusFrame = requestAnimationFrame(() => closeRef.current?.focus({ preventScroll: true }))

    return () => {
      cancelAnimationFrame(focusFrame)
      if (shell) shell.inert = wasInert
      document.body.style.overflow = previousBodyOverflow
      document.documentElement.style.overflow = previousRootOverflow
      document.body.style.paddingRight = previousPadding
      requestAnimationFrame(() => {
        if (!returnFocusTo?.isConnected) return
        returnFocusTo.focus({ preventScroll: true })
        if (Math.abs(window.scrollY - scrollY) > 1) window.scrollTo(0, scrollY)
      })
    }
  }, [returnFocusTo])

  useEffect(() => {
    if (!artwork || readyId !== artwork.id || items.length < 2) return
    const next = items[(index + 1) % items.length].fullImage
    if (!next || next === artwork.fullImage) return
    const preload = new Image()
    preload.decoding = 'async'
    preload.src = assetUrl(next)
  }, [artwork, index, items, readyId])

  useEffect(() => {
    if (mediaRef.current) {
      mediaRef.current.scrollTop = 0
      mediaRef.current.scrollLeft = 0
    }
  }, [index])

  useEffect(() => {
    function handleKeyDown(event: globalThis.KeyboardEvent) {
      if (event.key === 'Escape') { event.preventDefault(); onClose(); return }
      if (event.key === 'ArrowLeft') { event.preventDefault(); move(-1); return }
      if (event.key === 'ArrowRight') { event.preventDefault(); move(1); return }
      if (event.key !== 'Tab') return
      const dialog = dialogRef.current
      const focusable = dialog?.querySelectorAll<HTMLElement>('button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])')
      if (!dialog || !focusable?.length) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (!dialog.contains(document.activeElement)) { event.preventDefault(); closeRef.current?.focus(); return }
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus() }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus() }
    }
    function constrainFocus(event: FocusEvent) {
      if (event.target instanceof Node && !dialogRef.current?.contains(event.target)) closeRef.current?.focus({ preventScroll: true })
    }
    document.addEventListener('keydown', handleKeyDown)
    document.addEventListener('focusin', constrainFocus)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('focusin', constrainFocus)
    }
  }, [items.length, onClose])

  if (!artwork) return null

  function move(direction: number) {
    if (items.length < 2) return
    setIndex((current) => (current + direction + items.length) % items.length)
  }

  function handleTouchStart(event: TouchEvent<HTMLDivElement>) {
    const point = event.touches[0]
    touchStart.current = point ? { x: point.clientX, y: point.clientY } : null
  }

  function handleTouchEnd(event: TouchEvent<HTMLDivElement>) {
    const start = touchStart.current
    const point = event.changedTouches[0]
    touchStart.current = null
    if (!start || !point) return
    const dx = point.clientX - start.x
    const dy = point.clientY - start.y
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.3) move(dx < 0 ? 1 : -1)
  }

  return createPortal(<motion.div className="gallery-viewer-backdrop" initial={reducedMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: reducedMotion ? 0 : .18 }} onClick={(event) => { if (event.target === event.currentTarget) onClose() }}>
    <div className="gallery-viewer-panel" role="dialog" aria-modal="true" aria-labelledby="gallery-viewer-title" aria-describedby="gallery-viewer-description" ref={dialogRef}>
      <span className="gallery-visually-hidden" role="status">第 {index + 1} 张，共 {items.length} 张：{artwork.title}</span>
      <header className="gallery-viewer-toolbar">
        <div className="gallery-viewer-counter"><strong>ART ARCHIVE</strong><span>{String(index + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}</span></div>
        <div className="gallery-viewer-actions">
          <button type="button" aria-label="上一张作品" onClick={() => move(-1)} disabled={items.length < 2}><ChevronLeft size={22} aria-hidden="true" /></button>
          <button type="button" aria-label="下一张作品" onClick={() => move(1)} disabled={items.length < 2}><ChevronRight size={22} aria-hidden="true" /></button>
          <button type="button" className="gallery-viewer-close" aria-label="关闭作品查看器" onClick={onClose} ref={closeRef}><X size={22} aria-hidden="true" /></button>
        </div>
      </header>
      <div className="gallery-viewer-media" ref={mediaRef} onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd} onTouchCancel={() => { touchStart.current = null }}>
        <ViewerImage key={artwork.id} artwork={artwork} onReady={() => setReadyId(artwork.id)} />
      </div>
      <footer className="gallery-viewer-details">
        <div className="gallery-viewer-description-block"><span>{artwork.demo ? 'DEMO / 作品待上传' : 'ARTWORK / 作品档案'}</span><h2 id="gallery-viewer-title">{artwork.title}</h2><p id="gallery-viewer-description">{artwork.description}</p></div>
        <dl className="gallery-viewer-facts"><div><dt>类别</dt><dd>{artwork.category}</dd></div><div><dt>年份</dt><dd>{artwork.year ?? '待补充'}</dd></div>{artwork.tags.some((tag) => tag !== 'DEMO') && <div><dt>标签 / 工具</dt><dd>{artwork.tags.filter((tag) => tag !== 'DEMO').join(' · ')}</dd></div>}</dl>
      </footer>
    </div>
  </motion.div>, document.body)
}
