import { useState } from 'react'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { assetUrl } from '../assetUrl'
import { getProjectBySlug, projectCategories, projects, type Project, type ProjectCategory, type ProjectImage, type ProjectStatus } from '../data/projects'
import '../projects.css'

function ProjectStatusLabel({ status }: { status: ProjectStatus }) {
  return <span className="projects-status" data-status={status}>{status}</span>
}

function ProjectOverview({ project, number, compact = false }: { project: Project; number: string; compact?: boolean }) {
  if (project.cover) return <ProjectMedia image={project.cover} title={project.title} number={number} compact={compact} />

  return <div className="projects-structure">
    <p className="projects-structure-label">IMPLEMENTATION / 实现结构</p>
    <ol>{project.architecture.map((layer) => <li key={layer.name}><strong>{layer.name}</strong><p>{layer.detail}</p></li>)}</ol>
  </div>
}

function ProjectMedia({ image, title, number, compact = false }: { image: ProjectImage | null; title: string; number: string; compact?: boolean }) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null)
  const failed = image?.src === failedSrc
  return <div className={`projects-media${compact ? ' projects-media--compact' : ''}`} style={image?.ratio ? { aspectRatio: image.ratio } : undefined}>
    {image && !failed ? <img src={assetUrl(image.src)} alt={image.alt} loading={compact ? 'lazy' : 'eager'} decoding="async" onError={() => setFailedSrc(image.src)} />
      : <div className="projects-media-placeholder" role="img" aria-label={`${title}：${image ? '项目图片加载失败' : '项目图片待补充'}`}>
        <span className="projects-media-cross" aria-hidden="true">+</span>
        <span className="projects-media-number" aria-hidden="true">{number}</span>
        <div><span>{image ? 'IMAGE UNAVAILABLE' : 'IMAGE / PENDING'}</span><strong>{image ? '图片暂时无法显示' : '项目预览图待补充'}</strong></div>
      </div>}
  </div>
}

const categoryOptions: { value: 'all' | ProjectCategory; label: string }[] = [
  { value: 'all', label: '全部' },
  ...projectCategories.map((category) => ({ value: category, label: category })),
]

export function ProjectsPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const categoryParam = searchParams.get('category')
  const category = projectCategories.find((item) => item === categoryParam) ?? 'all'
  const visibleProjects = category === 'all' ? projects : projects.filter((project) => project.category === category)
  const [activeId, setActiveId] = useState(projects[0]?.id ?? '')
  const activeProject = visibleProjects.find((project) => project.id === activeId) ?? visibleProjects[0]
  const reduceMotion = useReducedMotion()

  function selectCategory(value: 'all' | ProjectCategory) {
    setSearchParams(value === 'all' ? {} : { category: value })
  }

  return <main className="projects-page" id="main-content" tabIndex={-1}>
    <div className="projects-inner">
      <header className="projects-header">
        <div><span className="projects-kicker">01 / DEVELOPMENT ARCHIVE</span><h1>PROJECTS<span>.</span></h1></div>
        <div className="projects-header-intro"><span>EXFOUR / CODE & INTERACTION</span><h2>开发项目档案</h2><p>从交互式个人网站到 AI 桌面宠物，记录界面、交互与应用逻辑的实现过程。</p></div>
      </header>

      <section className="projects-index-section" aria-labelledby="projects-index-title">
        <div className="projects-section-head"><div><span>INDEX / {String(visibleProjects.length).padStart(2, '0')}</span><h2 id="projects-index-title">项目索引</h2></div><p>选择分类，浏览项目资料与当前状态。</p></div>
        <div className="projects-filters" role="group" aria-label="项目分类">
          {categoryOptions.map((option) => <button key={option.value} type="button" aria-pressed={category === option.value} onClick={() => selectCategory(option.value)}>{option.label}<span>{option.value === 'all' ? projects.length : projects.filter((project) => project.category === option.value).length}</span></button>)}
        </div>
        <div className="projects-index-layout">
          <ol className="projects-index-list">
            {visibleProjects.map((project) => {
              const number = String(projects.indexOf(project) + 1).padStart(2, '0')
              return <li key={project.id}>
                <Link className={`projects-index-item${activeProject?.id === project.id ? ' is-current' : ''}`} to={`/projects/${project.slug}`} onMouseEnter={() => setActiveId(project.id)} onFocus={() => setActiveId(project.id)}>
                  <span className="projects-item-number">{number}</span>
                  <div className="projects-item-body"><span className="projects-item-meta">{project.category} / {project.subtitle}</span><strong>{project.title}</strong><span className="projects-item-description">{project.summary}</span><span className="projects-item-highlights">{project.highlights.join(' · ')}</span><div className="projects-item-mobile-media"><ProjectOverview project={project} number={number} compact /></div><span className="projects-item-footer"><ProjectStatusLabel status={project.status} /><span>查看项目 <ArrowUpRight size={18} aria-hidden="true" /></span></span></div>
                  <ArrowUpRight className="projects-item-arrow" size={24} aria-hidden="true" />
                </Link>
              </li>
            })}
          </ol>
          <aside className="projects-preview" aria-label="当前项目预览" aria-live="polite">
            {activeProject && <AnimatePresence initial={false} mode="sync">
              <motion.div key={activeProject.id} className="projects-preview-panel" initial={reduceMotion ? false : { opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={reduceMotion ? { opacity: 0 } : { opacity: 0, x: -12 }} transition={{ duration: reduceMotion ? 0 : .24 }}>
                <div className="projects-preview-top"><span>PROJECT / {String(projects.indexOf(activeProject) + 1).padStart(2, '0')}</span><span>{activeProject.category}</span></div>
                <ProjectOverview project={activeProject} number={String(projects.indexOf(activeProject) + 1).padStart(2, '0')} />
                <div className="projects-preview-info"><div><span className="projects-preview-subtitle">{activeProject.subtitle}</span><h3>{activeProject.title}</h3><p>{activeProject.summary}</p></div><div className="projects-preview-bottom"><div><ProjectStatusLabel status={activeProject.status} /><span>{activeProject.technologies.length ? activeProject.technologies.join(' / ') : '技术资料待补充'}</span></div><Link to={`/projects/${activeProject.slug}`}>查看项目档案 <ArrowUpRight size={19} aria-hidden="true" /></Link></div></div>
              </motion.div>
            </AnimatePresence>}
          </aside>
        </div>
      </section>
    </div>
  </main>
}

type DetailSection = { number: string; english: string; title: string; items: string[] }

function DetailContent({ section }: { section: DetailSection }) {
  return <section className="project-detail-section" aria-labelledby={`project-section-${section.number}`}>
    <span className="project-detail-number">{section.number} / {section.english}</span>
    <div><h2 id={`project-section-${section.number}`}>{section.title}</h2>{section.items.length === 1 ? <p>{section.items[0]}</p> : <ul>{section.items.map((item) => <li key={item}>{item}</li>)}</ul>}</div>
  </section>
}

function detailSections(project: Project): DetailSection[] {
  return [
    { number: '02', english: 'BACKGROUND', title: '项目背景', items: project.background ? [project.background] : [] },
    { number: '03', english: 'FEATURES', title: '已实现功能', items: project.features },
    { number: '04', english: 'TECHNICAL DESIGN', title: '技术设计', items: project.technicalDesign },
    { number: '05', english: 'MY ROLE', title: '我负责的部分', items: project.responsibilities },
    { number: '06', english: 'CHALLENGES', title: '开发难点', items: project.challenges },
    { number: '07', english: 'RESULTS', title: '项目成果', items: project.outcomes },
    { number: '08', english: 'ROADMAP', title: '后续计划', items: project.futurePlans },
    { number: '09', english: 'CURRENT SCOPE', title: '当前边界', items: project.limitations },
  ]
}

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const project = getProjectBySlug(slug)

  if (!project) return <main className="projects-page project-not-found" id="main-content" tabIndex={-1}><div className="projects-inner"><div className="project-detail-return"><Link to="/projects"><ArrowLeft size={18} aria-hidden="true" /> 返回项目列表</Link></div><span className="projects-kicker">PROJECT / NOT FOUND</span><h1>项目不存在</h1><p>这个项目档案尚未建立。请从项目索引选择已有条目。</p></div></main>

  const number = String(projects.indexOf(project) + 1).padStart(2, '0')
  const sections = detailSections(project)
  const readySections = sections.filter((section) => section.items.length > 0)
  const pendingSections = sections.filter((section) => section.items.length === 0)

  return <main className="projects-page project-detail" id="main-content" tabIndex={-1}>
    <div className="project-detail-return"><div className="projects-inner"><Link to="/projects"><ArrowLeft size={18} aria-hidden="true" /> 返回项目列表</Link><span>PROJECT FILE / {number}</span></div></div>
    <div className="projects-inner">
      <header className="project-detail-header"><div><span className="projects-kicker">{number} / {project.category}</span><h1>{project.title}<span>.</span></h1><p className="project-detail-subtitle">{project.subtitle}</p></div><div className="project-detail-summary"><ProjectStatusLabel status={project.status} /><p>{project.summary}</p><dl><div><dt>类别</dt><dd>{project.category}</dd></div><div><dt>技术</dt><dd>{project.technologies.length ? project.technologies.join(' / ') : '待补充'}</dd></div></dl></div></header>
      <ul className="project-detail-highlights" aria-label="项目重点">{project.highlights.map((item) => <li key={item}>{item}</li>)}</ul>
      <div className="project-detail-hero"><ProjectOverview project={project} number={number} /></div>
      {project.screenshots.length > 0 && <section className="project-screenshots" aria-labelledby="project-screenshots-title"><h2 id="project-screenshots-title">项目画面</h2><div>{project.screenshots.map((image, index) => <figure key={`${image.src}-${index}`}><ProjectMedia image={image} title={project.title} number={String(index + 1).padStart(2, '0')} /><figcaption>{image.alt}</figcaption></figure>)}</div></section>}
      <div className="project-detail-content">
        <section className="project-detail-section" aria-labelledby="project-overview-title"><span className="project-detail-number">01 / PROJECT OVERVIEW</span><div><h2 id="project-overview-title">项目概览</h2><p>{project.summary}</p>{(project.githubUrl || project.demoUrl) && <div className="project-external-links">{project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={18} aria-hidden="true" /></a>}{project.demoUrl && <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">在线体验 <ArrowUpRight size={18} aria-hidden="true" /></a>}</div>}</div></section>
        {readySections.map((section) => <DetailContent key={section.number} section={section} />)}
        {pendingSections.length > 0 && <section className="project-pending-sections" aria-labelledby="project-pending-title"><span className="project-detail-number">DATA / PENDING</span><div><h2 id="project-pending-title">资料待补充</h2><p>以下内容将在确认实际项目资料后更新：</p><ul>{pendingSections.map((section) => <li key={section.number}><span>{section.number}</span>{section.title}</li>)}</ul></div></section>}
      </div>
      <div className="project-detail-end"><Link to="/projects"><ArrowLeft size={18} aria-hidden="true" /> 返回全部项目</Link><span>DIMENSION FOUR / EXFOUR</span></div>
    </div>
  </main>
}
