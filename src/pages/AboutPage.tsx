import { useState } from 'react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { assetUrl } from '../assetUrl'
import { aboutContacts, aboutDirections, aboutExperiences, aboutSkillGroups } from '../data/about'
import '../about.css'

function SectionHeading({ number, english, title, id }: { number: string; english: string; title: string; id: string }) {
  return <div className="about-section-heading">
    <span className="about-section-index">{number} / {english}</span>
    <h2 id={id}>{title}<span aria-hidden="true">.</span></h2>
  </div>
}

function CharacterArtwork() {
  const [failed, setFailed] = useState(false)

  return <figure className="about-character">
    <div className="about-character-frame">
      {!failed && <img src={assetUrl('/assets/hero/character.png')} alt="Exfour 的原创角色立绘" loading="eager" decoding="async" onError={() => setFailed(true)} />}
      {failed && <div className="about-character-pending" role="img" aria-label="原创角色立绘素材待接入">
        <span className="about-character-plus" aria-hidden="true">+</span>
        <div><span>CHARACTER ARTWORK</span><strong>原创角色素材<br />待接入</strong><small>/assets/hero/character.png</small></div>
        <span className="about-character-outline" aria-hidden="true">04</span>
      </div>}
    </div>
    <figcaption><span>EXFOUR / ORIGINAL CHARACTER</span><span>{failed ? '图像待提供' : '原创角色立绘'}</span></figcaption>
  </figure>
}

export default function AboutPage() {
  return <main className="about-page" id="main-content" tabIndex={-1}>
    <section className="about-introduction" aria-labelledby="about-title">
      <div className="about-inner">
        <div className="about-topline"><span>05 / ABOUT EXFOUR</span><span>PROFILE / 个人介绍</span></div>
        <div className="about-intro-grid">
          <div className="about-intro-copy">
            <p className="about-kicker"><span aria-hidden="true" /> ART × CODE × WORLD</p>
            <h1 id="about-title">ABOUT <span>ME.</span></h1>
            <p className="about-chinese-title">关于我</p>
            <p className="about-lead">你好，我是 <strong>Exfour。</strong><br />一名软件工程专业在读的创作者。</p>
            <p className="about-description">我对前端开发、独立游戏和数字插画感兴趣，喜欢将代码与视觉设计结合，把想法逐步做成可以阅读、观看与体验的作品。</p>
            <dl className="about-profile-facts">
              <div><dt>当前身份</dt><dd>软件工程专业在读</dd></div>
              <div><dt>关注方向</dt><dd>前端交互 / 插画 / 独立游戏</dd></div>
            </dl>
          </div>
          <CharacterArtwork />
        </div>
      </div>
    </section>

    <section className="about-do" aria-labelledby="about-do-title">
      <div className="about-inner">
        <SectionHeading number="01" english="WHAT I DO" title="我正在做什么" id="about-do-title" />
        <ol className="about-direction-list">
          {aboutDirections.map((item) => <li key={item.number}>
            <Link className="about-direction" to={item.to}>
              <span className="about-row-number">{item.number}</span>
              <span className="about-direction-main"><span className="about-row-english">{item.english}</span><strong>{item.title}</strong></span>
              <span className="about-direction-detail"><span>{item.description}</span><small>{item.status}</small></span>
              <span className="about-direction-action">{item.action}<ArrowUpRight size={20} aria-hidden="true" /></span>
            </Link>
          </li>)}
        </ol>
      </div>
    </section>

    <section className="about-skills" aria-labelledby="about-skills-title">
      <div className="about-inner">
        <SectionHeading number="02" english="SKILLS & TOOLS" title="技能与工具" id="about-skills-title" />
        <div className="about-skill-groups">
          {aboutSkillGroups.map((group) => <section className="about-skill-group" key={group.number} aria-labelledby={`about-skill-${group.number}`}>
            <div className="about-skill-group-header"><span>{group.number} / {group.english}</span><h3 id={`about-skill-${group.number}`}>{group.title}</h3><p>{group.description}</p></div>
            <ul>{group.skills.map((skill) => <li key={skill.name}><strong>{skill.name}</strong><span>{skill.status}</span></li>)}</ul>
          </section>)}
        </div>
      </div>
    </section>

    <section className="about-experience" aria-labelledby="about-experience-title">
      <div className="about-inner">
        <SectionHeading number="03" english="SELECTED EXPERIENCE" title="项目与创作记录" id="about-experience-title" />
        <ol className="about-timeline">
          {aboutExperiences.map((item, index) => <li key={`${item.title}-${index}`}>
            <span className="about-timeline-node" aria-hidden="true" />
            <div className="about-timeline-date">{item.dateTime ? <time dateTime={item.dateTime}>{item.date}</time> : <span>{item.date}</span>}<small>{item.status}</small></div>
            <div className="about-timeline-content"><span className="about-row-english">{item.category}</span><h3>{item.title}</h3><p>{item.description}</p><Link to={item.to}>{item.action}<ArrowUpRight size={18} aria-hidden="true" /></Link></div>
          </li>)}
        </ol>
      </div>
    </section>

    <section className="about-contact" aria-labelledby="about-contact-title">
      <div className="about-inner">
        <SectionHeading number="04" english="CONTACT" title="联系与继续浏览" id="about-contact-title" />
        <ul className="about-contact-list">
          {aboutContacts.map((item) => {
            const content = <>
              <span>{item.label}</span>
              <strong>{item.detail}</strong>
              <span className="about-contact-action">{item.action}<ArrowUpRight size={19} aria-hidden="true" /></span>
            </>

            return <li key={item.label}>
              {item.kind === 'internal'
                ? <Link to={item.to} className="about-contact-link">{content}</Link>
                : <a href={item.to} className="about-contact-link" target={item.kind === 'external' ? '_blank' : undefined} rel={item.kind === 'external' ? 'noopener noreferrer' : undefined}>{content}</a>}
            </li>
          })}
        </ul>
        <div className="about-footer"><span>EXFOUR® / DIMENSION FOUR</span><Link to="/">返回首页 <ArrowRight size={18} aria-hidden="true" /></Link></div>
      </div>
    </section>
  </main>
}
