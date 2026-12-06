import { useRef, type MouseEvent } from 'react'
import { ArrowLeft, ArrowUpRight, Plus } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import GeometricBurst, { type GeometricBurstHandle } from '../components/GeometricBurst'
import { journalEntries } from '../data/journal'
import '../projects.css'
import '../journal.css'

function JournalMeta({ date, category }: { date: string; category: string }) {
  return <div className="journal-entry-meta">
    <time dateTime={date}>{date.replaceAll('-', '.')}</time>
    <span>{category}</span>
  </div>
}

export default function JournalPage() {
  const entries = [...journalEntries].sort((a, b) => b.date.localeCompare(a.date))

  return <main className="projects-page journal-page" id="main-content" tabIndex={-1}>
    <div className="projects-inner">
      <header className="projects-header">
        <div>
          <span className="projects-kicker">04 / JOURNAL</span>
          <h1>JOURNAL<span>.</span></h1>
        </div>
        <div className="projects-header-intro">
          <h2>创作日志</h2>
          <p>记录网站开发、视觉创作和作品更新。</p>
        </div>
      </header>
      <ol className="journal-entries" aria-label="创作记录">
        {entries.map((entry) => <li key={entry.id}>
          <Link className="journal-entry" to={`/journal/${entry.id}`}>
            <JournalMeta date={entry.date} category={entry.category} />
            <div className="journal-entry-content">
              <h2>{entry.title}</h2>
              <p>{entry.excerpt}</p>
            </div>
            <span className="journal-entry-action">阅读全文 <ArrowUpRight size={19} aria-hidden="true" /></span>
          </Link>
        </li>)}
      </ol>
    </div>
  </main>
}

export function JournalEntryPage() {
  const { slug } = useParams()
  const burst = useRef<GeometricBurstHandle>(null)
  const header = useRef<HTMLElement>(null)
  const entry = journalEntries.find((item) => item.id === slug)

  function handleHeaderClick(event: MouseEvent<HTMLElement>) {
    if (event.target !== event.currentTarget || window.getSelection()?.toString()) return
    const bounds = event.currentTarget.getBoundingClientRect()
    burst.current?.trigger({ x: event.clientX - bounds.left, y: event.clientY - bounds.top })
  }

  return <main className="projects-page journal-page" id="main-content" tabIndex={-1}>
    <div className="projects-inner journal-detail">
      <Link className="journal-back" to="/journal"><ArrowLeft size={18} aria-hidden="true" /> 返回日志</Link>
      {entry ? <article key={entry.id}>
        <header className="journal-article-header" ref={header} onClick={handleHeaderClick}>
          <div className="journal-article-top">
            <JournalMeta date={entry.date} category={entry.category} />
            <button type="button" className="journal-signal-button" onClick={(event) => {
              const bounds = header.current?.getBoundingClientRect()
              if (!bounds) return
              const button = event.currentTarget.getBoundingClientRect()
              burst.current?.trigger({ x: button.left + button.width / 2 - bounds.left, y: button.top + button.height / 2 - bounds.top })
            }}><Plus size={18} aria-hidden="true" /> 触发图形</button>
          </div>
          <h1>{entry.title}</h1>
          <GeometricBurst ref={burst} light />
        </header>
        <div className="journal-article-body">
          {entry.body.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
        </div>
      </article> : <section className="journal-article-header">
        <h1>文章不存在</h1>
        <p>你可以返回创作日志浏览已有文章。</p>
      </section>}
    </div>
  </main>
}
