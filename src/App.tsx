import { useEffect, useRef, useState } from 'react'
import { ArrowDownRight, ArrowRight, ArrowUpRight, Menu, X } from 'lucide-react'
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'
import { Link, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { assetUrl } from './assetUrl'
import GeometricBurst, { type BurstKind, type GeometricBurstHandle } from './components/GeometricBurst'
import { selectedWorks } from './data/works'
import GalleryPage from './pages/GalleryPage'
import AboutPage from './pages/AboutPage'
import JournalPage, { JournalEntryPage } from './pages/JournalPage'
import UniversePage from './pages/UniversePage'
import { ProjectDetailPage, ProjectsPage } from './pages/ProjectsPages'

const navItems = [
  { label: 'PROJECTS', to: '/projects' },
  { label: 'GALLERY', to: '/gallery' },
  { label: 'UNIVERSE', to: '/universe' },
  { label: 'JOURNAL', to: '/journal' },
  { label: 'ABOUT', to: '/about' },
]

const MotionLink = motion.create(Link)

const responseRays = Array.from({ length: 11 }, (_, index) => {
  const angle = (-90 + (index - 5) * 4.2) * Math.PI / 180
  const inner = 32 + index % 3
  const outer = 45 + index % 4
  return {
    x1: Math.cos(angle) * inner,
    y1: Math.sin(angle) * inner,
    x2: Math.cos(angle) * outer,
    y2: Math.sin(angle) * outer,
    accent: index === 2 || index === 8,
  }
})

function SiteHeader({ displayedPath }: { displayedPath: string }) {
  const [open, setOpen] = useState(false)
  const reduceMotion = useReducedMotion()
  const isActive = (to: string) => displayedPath === to || displayedPath.startsWith(`${to}/`)

  useEffect(() => setOpen(false), [displayedPath])

  return (
    <header className="site-header">
      <Link className="brand" to="/" aria-label="EXFOUR, go to home">EXFOUR<span>®</span></Link>
      <span className="header-index">SYS_004 <span className="index-square" /> INDEPENDENT CREATIVE ARCHIVE</span>
      <nav className="desktop-nav" aria-label="Main navigation">
        {navItems.map((item) => <Link key={item.to} to={item.to} className={isActive(item.to) ? 'active' : undefined} aria-current={isActive(item.to) ? 'page' : undefined}>{item.label}</Link>)}
      </nav>
      <button className="menu-toggle" type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>
        {open ? <X size={22} strokeWidth={1.8} /> : <Menu size={22} strokeWidth={1.8} />}
      </button>
      <AnimatePresence>
        {open && <motion.nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation" initial={reduceMotion ? false : { opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }} transition={{ duration: reduceMotion ? 0 : .2 }}>
          {navItems.map((item, index) => <Link key={item.to} to={item.to} className={isActive(item.to) ? 'active' : undefined} aria-current={isActive(item.to) ? 'page' : undefined}><span>0{index + 1}</span>{item.label}<ArrowUpRight size={20} /></Link>)}
        </motion.nav>}
      </AnimatePresence>
    </header>
  )
}

function CharacterVisual() {
  const [failed, setFailed] = useState(false)
  return <div className="character-visual">
    {!failed && <img src={assetUrl('/assets/hero/character.png')} alt="EXFOUR original white-haired character in black and white clothing with blue accents" onError={() => setFailed(true)} />}
    {failed && <div className="character-placeholder" role="img" aria-label="Reserved space for EXFOUR's original character illustration">
      <svg viewBox="0 0 470 630" aria-hidden="true" focusable="false">
        <path className="silhouette-fill" d="M91 54h234l58 60v422l-63 55H91l-32-49V101Z" />
        <path className="silhouette-line" d="M91 54v537m234-537v60h58M59 101h324M59 542h324M90 169h259M90 468h259M112 189v260m215-260v260" />
        <path className="silhouette-blue" d="M59 299h324v74H59zM90 120h73v14H90zM279 506h70v14h-70z" />
        <text x="219" y="350" className="placeholder-number" textAnchor="middle">04</text>
        <path className="silhouette-line" d="M194 212h50m-25-25v50M194 428h50m-25-25v50" />
      </svg>
      <div className="placeholder-stamp"><span>VISUAL AGENT / 004</span><strong>CHARACTER<br />ASSET SLOT</strong><span>DROP /assets/hero/character.png</span></div>
    </div>}
  </div>
}

function EntryPoster() {
  const reduceMotion = useReducedMotion()
  const [compactMotion, setCompactMotion] = useState(() => window.matchMedia('(max-width: 600px)').matches)
  const { scrollY } = useScroll()
  const titleX = useTransform(scrollY, [0, 700], [0, reduceMotion ? 0 : compactMotion ? -20 : -60])
  const blueTitleX = useTransform(scrollY, [0, 700], [0, reduceMotion ? 0 : compactMotion ? 8 : 24])
  const decorOpacity = useTransform(scrollY, [0, 700], [1, reduceMotion ? 1 : .7])
  const halftoneOpacity = useTransform(scrollY, [0, 700], [.55, reduceMotion ? .55 : 0])
  const ringRotate = useTransform(scrollY, [0, 700], [0, reduceMotion ? 0 : compactMotion ? 6 : 15])
  const ringScale = useTransform(scrollY, [0, 700], [1, reduceMotion ? 1 : compactMotion ? 1.025 : 1.055])
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const radialX = useTransform(pointerX, value => value * 12)
  const radialY = useTransform(pointerY, value => value * 12)
  const characterX = useTransform(pointerX, value => value * -13)
  const characterY = useTransform(pointerY, value => value * -10)
  const ringAngle = useMotionValue(0)
  const ringActivity = useMotionValue(0)
  const smoothRingAngle = useSpring(ringAngle, { stiffness: 260, damping: 32 })
  const smoothRingActivity = useSpring(ringActivity, { stiffness: 320, damping: 30 })
  const posterRef = useRef<HTMLElement | null>(null)
  const radialRef = useRef<HTMLDivElement | null>(null)
  const burstRef = useRef<GeometricBurstHandle | null>(null)
  const pointerBounds = useRef<{ left: number; top: number; width: number; height: number } | null>(null)
  const ringBounds = useRef<{ centerX: number; centerY: number; radius: number } | null>(null)
  const pendingPointer = useRef<{ x: number; y: number; angle: number; activity: number } | null>(null)
  const pointerFrame = useRef<number | null>(null)
  const canTrackPointer = useRef(false)

  useEffect(() => {
    const query = window.matchMedia('(max-width: 600px)')
    const update = () => setCompactMotion(query.matches)
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    const invalidateBounds = () => {
      pointerBounds.current = null
      ringBounds.current = null
    }
    window.addEventListener('resize', invalidateBounds)
    return () => {
      window.removeEventListener('resize', invalidateBounds)
      if (pointerFrame.current !== null) window.cancelAnimationFrame(pointerFrame.current)
    }
  }, [])

  useEffect(() => {
    if (reduceMotion) {
      canTrackPointer.current = false
      pointerBounds.current = null
      ringBounds.current = null
      pendingPointer.current = null
      if (pointerFrame.current !== null) window.cancelAnimationFrame(pointerFrame.current)
      pointerFrame.current = null
      pointerX.set(0)
      pointerY.set(0)
      ringActivity.set(0)
    }
  }, [reduceMotion, pointerX, pointerY, ringActivity])

  function readPointerBounds(element: HTMLElement) {
    const rect = element.getBoundingClientRect()
    pointerBounds.current = {
      left: rect.left + window.scrollX,
      top: rect.top + window.scrollY,
      width: rect.width,
      height: rect.height,
    }
  }

  function readRingBounds() {
    const rect = radialRef.current?.getBoundingClientRect()
    if (!rect) return
    ringBounds.current = {
      centerX: rect.left + window.scrollX + rect.width / 2,
      centerY: rect.top + window.scrollY + rect.height / 2,
      radius: rect.width / 2,
    }
  }

  function beginPointer(event: React.PointerEvent<HTMLElement>) {
    canTrackPointer.current = !reduceMotion && event.pointerType !== 'touch' && window.matchMedia('(hover: hover) and (pointer: fine)').matches
    if (!canTrackPointer.current) return
    readPointerBounds(event.currentTarget)
    readRingBounds()
    updatePointer(event)
  }

  function updatePointer(event: React.PointerEvent<HTMLElement>) {
    if (!canTrackPointer.current || reduceMotion) return
    if (!pointerBounds.current) readPointerBounds(event.currentTarget)
    if (!ringBounds.current) readRingBounds()
    const bounds = pointerBounds.current
    const ring = ringBounds.current
    if (!bounds) return
    const dx = ring ? event.pageX - ring.centerX : 0
    const dy = ring ? event.pageY - ring.centerY : 0
    const distance = Math.hypot(dx, dy)
    const activity = ring ? Math.max(0, 1 - Math.abs(distance - ring.radius * .78) / (ring.radius * .45)) : 0
    pendingPointer.current = {
      x: Math.max(-.5, Math.min(.5, (event.pageX - bounds.left) / bounds.width - .5)),
      y: Math.max(-.5, Math.min(.5, (event.pageY - bounds.top) / bounds.height - .5)),
      angle: Math.atan2(dy, dx) * 180 / Math.PI + 90,
      activity,
    }
    if (pointerFrame.current !== null) return
    pointerFrame.current = window.requestAnimationFrame(() => {
      if (pendingPointer.current) {
        pointerX.set(pendingPointer.current.x)
        pointerY.set(pendingPointer.current.y)
        const angle = pendingPointer.current.angle
        ringAngle.set(angle + 360 * Math.round((ringAngle.get() - angle) / 360))
        ringActivity.set(pendingPointer.current.activity)
      }
      pointerFrame.current = null
    })
  }

  function endPointer() {
    canTrackPointer.current = false
    pointerBounds.current = null
    ringBounds.current = null
    pendingPointer.current = null
    if (pointerFrame.current !== null) window.cancelAnimationFrame(pointerFrame.current)
    pointerFrame.current = null
    pointerX.set(0)
    pointerY.set(0)
    ringActivity.set(0)
  }

  function triggerBurst(clientX: number, clientY: number, kind: BurstKind) {
    const poster = posterRef.current?.getBoundingClientRect()
    if (!poster) return
    burstRef.current?.trigger({ x: clientX - poster.left, y: clientY - poster.top, kind })
  }

  function handlePosterClick(event: React.MouseEvent<HTMLElement>) {
    const target = event.target
    if (target instanceof Element && target.closest('a, button, input, textarea, select, h1, h2, p, .hero-kicker, .poster-meta, .poster-bottom, [contenteditable="true"]')) return
    if (window.getSelection()?.toString().trim()) return

    const ring = radialRef.current?.getBoundingClientRect()
    const distance = ring ? Math.hypot(event.clientX - ring.left - ring.width / 2, event.clientY - ring.top - ring.height / 2) : Infinity
    const kind: BurstKind = ring && distance >= ring.width * .27 && distance <= ring.width * .5 ? 'ring' : 'field'
    triggerBurst(event.clientX, event.clientY, kind)
  }

  function activateRingSignal(event: React.MouseEvent<HTMLButtonElement>) {
    event.stopPropagation()
    const ring = radialRef.current?.getBoundingClientRect()
    if (!ring) return
    triggerBurst(ring.left + ring.width * .71, ring.top + ring.height * .25, 'ring')
  }

  return <section ref={posterRef} className="entry-poster" aria-labelledby="hero-title" onPointerEnter={beginPointer} onPointerMove={updatePointer} onPointerLeave={endPointer} onClick={handlePosterClick}>
    <div className="poster-grid" aria-hidden="true" />
    <motion.div className="slash-entry slash-top" aria-hidden="true" initial={reduceMotion ? false : { opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: .15, duration: .6 }}><div className="yellow-slash" /></motion.div>
    <motion.div className="slash-entry slash-right" aria-hidden="true" initial={reduceMotion ? false : { opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: .5, duration: .6 }}><div className="yellow-slash" /></motion.div>
    <motion.div ref={radialRef} className="hero-radial" aria-hidden="true" style={{ opacity: decorOpacity, x: radialX, y: radialY }}>
      <motion.div className="radial-scroll" style={{ rotate: ringRotate, scale: ringScale }}>
        <motion.div className="radial-entrance" initial={reduceMotion ? false : { scale: .8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 1.1, delay: .2 }}><div className="radial-core" /></motion.div>
        <motion.div className="radial-response" style={{ rotate: smoothRingAngle, opacity: smoothRingActivity }}>
          <svg viewBox="-50 -50 100 100" aria-hidden="true" focusable="false">
            {responseRays.map((ray, index) => <line key={index} x1={ray.x1} y1={ray.y1} x2={ray.x2} y2={ray.y2} className={ray.accent ? 'response-ray response-ray--accent' : 'response-ray'} />)}
          </svg>
        </motion.div>
      </motion.div>
    </motion.div>
    <motion.svg className="ring-hit-zone" viewBox="0 0 100 100" aria-hidden="true" focusable="false" style={{ x: radialX, y: radialY }}>
      <circle className="ring-hit-stroke" cx="50" cy="50" r="39" fill="none" stroke="transparent" strokeWidth="20" onClick={event => { event.stopPropagation(); triggerBurst(event.clientX, event.clientY, 'ring') }} />
    </motion.svg>
    <motion.div className="hero-halftone" aria-hidden="true" style={{ opacity: halftoneOpacity }} />
    <div className="hero-barcode" aria-hidden="true" />
    <span className="poster-cross cross-one" aria-hidden="true">+</span><span className="poster-cross cross-two" aria-hidden="true">+</span>
    <div className="poster-meta"><span>FIG. 001 / ENTRY POSTER</span></div>
    <button type="button" className="ring-console" aria-label="Activate decorative radial signal" onClick={activateRingSignal}><span aria-hidden="true">＋</span> INTERACT / SIGNAL 04</button>
    <GeometricBurst ref={burstRef} />
    <div className="hero-copy">
      <motion.p className="hero-kicker" initial={reduceMotion ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .12 }}>ART DIRECTED PORTFOLIO <span>///</span> VOL. 01</motion.p>
      <motion.h1 id="hero-title" className="hero-title" style={{ x: titleX }}>
        <motion.span className="title-line" initial={reduceMotion ? false : { opacity: 0, y: 55 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7, delay: .18 }}>DIMENSION<span className="title-echo" aria-hidden="true">DIMENSION</span></motion.span>
        <motion.span className="title-line title-second" style={{ x: blueTitleX }} initial={reduceMotion ? false : { opacity: 0, y: 55 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7, delay: .32 }}>FOUR<span className="title-period">.</span><span className="title-echo" aria-hidden="true">FOUR.</span></motion.span>
      </motion.h1>
      <motion.div className="hero-intro" initial={reduceMotion ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .65 }}>
        <span className="intro-rule" aria-hidden="true" />
        <div className="hero-intro-content">
          <h2>你好，我是 <span>Exfour。</span></h2>
          <p className="hero-lead">一名用绘画与代码创造交互作品的开发者。</p>
          <p className="hero-detail">这里收藏着我的软件项目、原创插画、独立游戏与角色世界。</p>
        </div>
      </motion.div>
      <motion.div className="hero-actions" initial={reduceMotion ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .75 }}>
        <a className="button button-primary" href="#archive"><span className="button-label"><strong>探索我的作品</strong><small>EXPLORE WORKS</small></span><ArrowDownRight size={20} /></a>
        <Link className="button button-secondary" to="/projects"><span className="button-label"><strong>查看开发项目</strong><small>VIEW PROJECTS</small></span><ArrowUpRight size={20} /></Link>
      </motion.div>
    </div>
    <motion.div className="hero-character" style={{ x: characterX, y: characterY }}>
      <motion.div className="character-entrance" initial={reduceMotion ? false : { opacity: 0, y: 45 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .9, delay: .5 }}>
        <CharacterVisual />
        <div className="character-label"><span className="label-dot" /> <span>VISUAL AGENT<br /><b>EXF–004 / ORIGINAL</b></span></div>
      </motion.div>
    </motion.div>
    <div className="poster-bottom"><span>向下探索 <ArrowDownRight size={16} /></span><span>© EXFOUR 2026</span></div>
  </section>
}

function Identity() {
  const reduceMotion = useReducedMotion()
  return <section className="identity-section" id="identity" aria-labelledby="identity-title">
    <div className="section-index"><span>02 / WHAT I CREATE</span></div>
    <div className="identity-layout">
      <h2 id="identity-title" className="identity-title">ART.<br />CODE.<br /><span>WORLD.</span></h2>
      <div className="identity-copy">
        <motion.h3 initial={reduceMotion ? false : { opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .65 }} transition={{ duration: .55, ease: [.22, 1, .36, 1] }}>从画笔，到代码。</motion.h3>
        <motion.p initial={reduceMotion ? false : { opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .55 }} transition={{ duration: .55, delay: .08, ease: [.22, 1, .36, 1] }}>我用插画创造角色与世界，也尝试通过编程将这些想法变成可以体验的游戏与软件。</motion.p>
      </div>
    </div>
    <motion.div className="identity-rule" aria-hidden="true" initial={reduceMotion ? false : { scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true, amount: .8 }} transition={{ duration: .7, ease: [.22, 1, .36, 1] }} />
    <div className="identity-directions" aria-label="创作方向">
      {[
        { to: '/projects', number: '01', title: '软件开发', english: 'DEVELOPMENT', description: '把想法做成可以使用和探索的交互界面。' },
        { to: '/gallery', number: '02', title: '插画与视觉设计', english: 'ILLUSTRATION', description: '绘制角色、海报与属于它们的视觉语言。' },
        { to: '/universe', number: '03', title: '独立游戏与原创世界观', english: 'GAMES & WORLDS', description: '让原创设定成为未来可体验的故事与游戏。' },
      ].map((item, index) => <MotionLink className="direction-row" to={item.to} key={item.to} initial={reduceMotion ? false : { opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .3 }} transition={{ duration: .48, delay: index * .045, ease: [.22, 1, .36, 1] }}>
        <span className="direction-number">{item.number}</span>
        <span className="direction-name"><strong>{item.title}</strong><small>{item.english}</small></span>
        <span className="direction-description">{item.description}</span>
        <ArrowUpRight size={26} strokeWidth={1.5} aria-hidden="true" />
      </MotionLink>)}
    </div>
    <p className="identity-next">这些方向汇入下方的作品档案。<ArrowDownRight size={20} aria-hidden="true" /></p>
  </section>
}

function ArchivePortal() {
  const reduceMotion = useReducedMotion()
  const [activeIndex, setActiveIndex] = useState(0)
  const activeWork = selectedWorks[activeIndex]
  return <section className="archive-section" id="archive" aria-labelledby="archive-title">
    <div className="section-index light"><span>03 / SELECTED WORKS</span></div>
    <div className="archive-heading">
      <h2 id="archive-title">SELECTED<br />WORKS<span>.</span></h2>
      <div className="archive-heading-copy"><h3>精选作品与栏目</h3><p>浏览开发项目、插画与原创世界观档案。</p></div>
    </div>
    <div className="work-explorer">
      <div className="work-list">
        {selectedWorks.map((item, index) => <MotionLink
          className={`work-row${index === activeIndex ? ' is-active' : ''}`}
          to={item.to}
          key={item.id}
          onMouseEnter={() => setActiveIndex(index)}
          onFocus={() => setActiveIndex(index)}
          initial={reduceMotion ? false : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, amount: .3 }}
          variants={{ hidden: {}, visible: {} }}
        >
          <span className="work-number">{item.number}</span>
          <motion.span className="work-body" variants={{ hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0, transition: { duration: .5, delay: .13 + index * .025, ease: [.22, 1, .36, 1] } } }}><strong>{item.title}</strong><span className="work-chinese">{item.chinese}</span><span className="work-summary">{item.summary}</span><span className="work-meta">{item.category}<span aria-hidden="true">/</span>{item.status}</span></motion.span>
          <motion.span className="work-mobile-preview" aria-hidden="true" variants={{ hidden: { opacity: 0, clipPath: 'inset(0 100% 0 0)' }, visible: { opacity: 1, clipPath: 'inset(0 0% 0 0)', transition: { duration: .48, delay: index * .025, ease: [.22, 1, .36, 1] } } }}><span>{item.number}</span></motion.span>
          <span className="work-enter">进入档案 <ArrowUpRight size={22} strokeWidth={1.5} aria-hidden="true" /></span>
        </MotionLink>)}
      </div>
      <motion.aside className="work-preview" aria-hidden="true" initial={reduceMotion ? false : 'hidden'} whileInView="visible" viewport={{ once: true, amount: .15 }} variants={{ hidden: {}, visible: {} }}>
        <motion.div className="work-preview-reveal" variants={{ hidden: { clipPath: 'inset(0 100% 0 0)', opacity: .6 }, visible: { clipPath: 'inset(0 0% 0 0)', opacity: 1, transition: { duration: .62, ease: [.22, 1, .36, 1] } } }}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={activeWork.id} className="work-preview-frame" initial={reduceMotion ? false : { opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }} exit={reduceMotion ? undefined : { opacity: 0, x: -14 }} transition={{ duration: reduceMotion ? 0 : .22 }}>
            <span className="preview-index">FILE / {activeWork.number}</span>
            <div className="preview-geometry"><span className="preview-orbit" /><span className="preview-mark">{activeWork.number}</span><span className="preview-rule" /></div>
            <div className="preview-caption"><strong>{activeWork.title}</strong><span>{activeWork.chinese}</span><p>{activeWork.summary}</p></div>
          </motion.div>
        </AnimatePresence>
        </motion.div>
      </motion.aside>
    </div>
    <div className="archive-footer"><span>EXFOUR® / DIMENSION FOUR</span><Link to="/projects">查看开发项目 <ArrowRight size={17} /></Link></div>
  </section>
}

function Home() {
  return <main id="main-content" tabIndex={-1}><EntryPoster /><Identity /><ArchivePortal /></main>
}

function NotFoundPage() {
  const page = { number: '—', title: 'NOT FOUND', chinese: '页面不存在', status: '404', description: '这个档案入口不存在。' }
  return <main id="main-content" tabIndex={-1} className="interior-page">
    <div className="interior-topline"><span>EXFOUR ARCHIVE / {page.number}</span></div>
    <div className="interior-watermark" aria-hidden="true">{page.number}</div>
    <div className="interior-content"><span className="interior-tag"><i aria-hidden="true" /> {page.status}</span><h1>{page.title}<span>.</span></h1><div className="interior-info"><span>{page.chinese}</span><p>{page.description}</p></div><div className="interior-actions"><Link to="/" className="button button-primary">返回首页 <ArrowUpRight size={19} aria-hidden="true" /></Link><Link to="/projects" className="button button-secondary">查看项目 <ArrowUpRight size={19} aria-hidden="true" /></Link></div></div>
    <div className="interior-bottom"><span>DIMENSION FOUR — © 2026</span></div>
  </main>
}

type TransitionPhase = 'idle' | 'covering' | 'switching' | 'revealing'

export default function App() {
  const location = useLocation()
  const navigate = useNavigate()
  const reduceMotion = useReducedMotion()
  const [displayLocation, setDisplayLocation] = useState(location)
  const [phase, setPhase] = useState<TransitionPhase>('idle')
  const phaseRef = useRef<TransitionPhase>('idle')
  const pendingPath = useRef<string | null>(null)
  const awaitingLocation = useRef(false)
  const currentLocation = useRef(location)
  const previousPath = useRef(displayLocation.pathname)
  currentLocation.current = location

  function changePhase(next: TransitionPhase) {
    phaseRef.current = next
    setPhase(next)
  }

  useEffect(() => {
    if (reduceMotion) {
      const pending = pendingPath.current
      pendingPath.current = null
      awaitingLocation.current = false
      changePhase('idle')
      if (pending) navigate(pending)
      setDisplayLocation(location)
      return
    }

    if (location.key === displayLocation.key) return
    if (location.pathname === displayLocation.pathname) {
      if (phaseRef.current === 'covering') pendingPath.current = null
      if (phaseRef.current === 'switching') awaitingLocation.current = false
      setDisplayLocation(location)
      return
    }
    if (phaseRef.current === 'idle') changePhase('covering')
    else if (phaseRef.current === 'covering') pendingPath.current = null
    else if (phaseRef.current === 'switching') {
      awaitingLocation.current = false
      setDisplayLocation(location)
    }
  }, [location, displayLocation.key, phase, reduceMotion, navigate])

  useEffect(() => {
    if (phaseRef.current === 'switching' && !awaitingLocation.current && displayLocation.key === location.key) {
      changePhase('revealing')
    }
  }, [displayLocation.key, location.key, phase])

  useEffect(() => {
    window.scrollTo(0, 0)
    if (previousPath.current !== displayLocation.pathname) {
      document.getElementById('main-content')?.focus({ preventScroll: true })
    }
    previousPath.current = displayLocation.pathname
  }, [displayLocation.pathname])

  function handleNavigationCapture(event: React.MouseEvent<HTMLDivElement>) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    const anchor = event.target instanceof Element ? event.target.closest('a[href]') : null
    if (!anchor || !event.currentTarget.contains(anchor) || anchor.hasAttribute('download') || (anchor.getAttribute('target') && anchor.getAttribute('target') !== '_self')) return
    const href = anchor.getAttribute('href')
    if (!href) return
    const destination = new URL(href, window.location.href)
    if (destination.origin !== window.location.origin) return
    const basePath = import.meta.env.BASE_URL.replace(/\/$/, '')
    if (destination.pathname !== basePath && !destination.pathname.startsWith(`${basePath}/`)) return

    const routePath = destination.pathname.slice(basePath.length) || '/'
    if (!reduceMotion && phaseRef.current !== 'idle') {
      event.preventDefault()
      event.stopPropagation()
      return
    }
    if (destination.pathname === window.location.pathname && destination.search === window.location.search) {
      if (destination.hash) return
      event.preventDefault()
      event.stopPropagation()
      if (window.location.hash) navigate(routePath + destination.search, { replace: true })
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })
      return
    }
    if (reduceMotion) return

    event.preventDefault()
    event.stopPropagation()
    pendingPath.current = routePath + destination.search + destination.hash
    changePhase('covering')
  }

  function handleWipeComplete() {
    if (phaseRef.current === 'covering') {
      changePhase('switching')
      const pending = pendingPath.current
      pendingPath.current = null
      if (pending) {
        awaitingLocation.current = true
        navigate(pending)
      } else {
        setDisplayLocation(currentLocation.current)
      }
    } else if (phaseRef.current === 'revealing') {
      changePhase('idle')
    }
  }

  return <div className="app-shell" onClickCapture={handleNavigationCapture} data-transition-phase={phase}>
    <a href="#main-content" className="skip-link">Skip to content</a>
    <SiteHeader displayedPath={displayLocation.pathname} />
    <div>
      <Routes location={displayLocation}>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/projects/:slug" element={<ProjectDetailPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/universe" element={<UniversePage />} />
        <Route path="/journal" element={<JournalPage />} />
        <Route path="/journal/:slug" element={<JournalEntryPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </div>
    {!reduceMotion && <motion.div className={`route-wipe${phase === 'idle' ? '' : ' is-active'}`} aria-hidden="true" initial={false} animate={{ scaleX: phase === 'covering' || phase === 'switching' ? 1 : 0, transformOrigin: phase === 'revealing' ? 'right center' : 'left center' }} transition={{ duration: phase === 'covering' ? .3 : phase === 'revealing' ? .36 : 0, ease: 'easeInOut' }} onAnimationComplete={handleWipeComplete} />}
  </div>
}
