import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './App.css'

gsap.registerPlugin(ScrollTrigger)

const projects = [
  {
    number: '01', title: 'Citylense', type: 'AI-powered civic reporting platform', year: '2026',
    description: 'A civic issue reporting platform where people submit geo-tagged reports, AI verifies the issue, and reports are routed to the relevant municipal department.',
    stack: ['React', 'Node.js', 'Express', 'AI triage'], repo: 'citylense', live: 'https://citylense.vercel.app/', art: 'citylense',
  },
  {
    number: '02', title: 'Coffeeweb', type: 'Hackathon · coffee shop experience', year: '2025',
    description: 'A coffee shop web experience created for a hackathon, bringing expressive visuals and motion into a playful digital storefront.',
    stack: ['React', 'Tailwind CSS', 'GSAP', 'Three.js'], repo: 'Coffeeweb_hackathon', live: 'https://coffeeweb-hackathon.vercel.app/', art: 'coffee',
  },
]

const skillGroups = [
  { title: 'Interface', id: '01', items: 'React · JavaScript · HTML · CSS · Tailwind · GSAP · Framer Motion' },
  { title: 'Engineering', id: '02', items: 'Node.js · Express · REST APIs · MongoDB · SQL · PHP' },
  { title: 'Languages', id: '03', items: 'JavaScript · Python · Java · PHP' },
  { title: 'Infrastructure', id: '04', items: 'Git · GitHub · Docker · Kubernetes · Microsoft Azure' },
]

function Arrow({ diagonal = false }) {
  return <span aria-hidden="true" className="arrow">{diagonal ? '↗' : '↓'}</span>
}

function ProjectArtwork({ art }) {
  return <div className={`project-art ${art}`} aria-hidden="true">
    {art === 'citylense' && <>
      <span className="art-eyebrow">A CITY THAT LISTENS</span>
      <span className="city-word">city<br /><em>lense.</em></span>
      <span className="city-map"><i /><i /><i /><i /><b>⌖</b><small>LIVE CIVIC MAP <span>●</span></small></span>
      <span className="city-label">REPORT · VERIFY · TRANSFORM</span>
      <span className="art-index">CIVIC ISSUES, BROUGHT INTO FOCUS — 01/02</span>
    </>}
    {art === 'coffee' && <>
      <span className="art-eyebrow">GOOD THINGS TAKE TIME</span>
      <span className="coffee-word">slow<br />coffee<span>.</span></span>
      <span className="coffee-cup"><i /></span>
      <span className="art-index">A LITTLE MOMENT, JUST FOR YOU — 01/03</span>
    </>}
    <span className="art-cross">✳</span>
  </div>
}

function App() {
  const root = useRef(null)
  const heroRef = useRef(null)
  const [loading, setLoading] = useState(true)
  const [exiting, setExiting] = useState(false)
  const [progress, setProgress] = useState(0)
  const [activeSkill, setActiveSkill] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)
  const [cursor, setCursor] = useState({ x: -100, y: -100, visible: false })

  useEffect(() => {
    const start = performance.now()
    let frame
    const tick = (now) => {
      const next = Math.min(100, Math.round(((now - start) / 1150) * 100))
      setProgress(next)
      if (next < 100) frame = requestAnimationFrame(tick)
      else {
        setExiting(true)
        window.setTimeout(() => setLoading(false), 460)
      }
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [])

  useEffect(() => {
    if (loading) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const ctx = gsap.context(() => {
      gsap.from('.hero-kicker, .hero-title, .hero-copy, .hero-lower', {
        y: 28, opacity: 0, duration: 0.85, stagger: 0.12, ease: 'power3.out', clearProps: 'all',
      })
      gsap.utils.toArray('[data-reveal]').forEach((element) => {
        gsap.from(element, {
          y: 34, opacity: 0, duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: element, start: 'top 88%', once: true },
        })
      })
      gsap.to('.orbit-one', { rotate: 360, duration: 48, repeat: -1, ease: 'none' })
      gsap.to('.orbit-two', { rotate: -360, duration: 68, repeat: -1, ease: 'none' })
      gsap.to('.hero-orb', { y: -13, duration: 3.4, yoyo: true, repeat: -1, ease: 'sine.inOut' })
      gsap.to('.orb-glint', { x: 16, opacity: 0.82, duration: 3, yoyo: true, repeat: -1, ease: 'sine.inOut' })
    }, root)
    return () => ctx.revert()
  }, [loading])

  useEffect(() => {
    const hero = heroRef.current
    if (!hero || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const object = hero.querySelector('.hero-object')
    const action = hero.querySelector('.round-cta')
    const move = (event) => {
      const bounds = hero.getBoundingClientRect()
      const x = (event.clientX - bounds.left) / bounds.width - 0.5
      const y = (event.clientY - bounds.top) / bounds.height - 0.5
      hero.style.setProperty('--spot-x', `${event.clientX - bounds.left}px`)
      hero.style.setProperty('--spot-y', `${event.clientY - bounds.top}px`)
      gsap.to(object, { x: x * 18, rotationY: x * 10, rotationX: -y * 8, duration: 0.8, ease: 'power3.out', overwrite: 'auto' })
      gsap.to(action, { x: x * 13, y: y * 10, duration: 0.55, ease: 'power3.out', overwrite: 'auto' })
    }
    const reset = () => {
      gsap.to(object, { x: 0, rotationY: 0, rotationX: 0, duration: 1, ease: 'power3.out', overwrite: 'auto' })
      gsap.to(action, { x: 0, y: 0, duration: 0.7, ease: 'power3.out', overwrite: 'auto' })
    }
    hero.addEventListener('pointermove', move)
    hero.addEventListener('pointerleave', reset)
    return () => { hero.removeEventListener('pointermove', move); hero.removeEventListener('pointerleave', reset) }
  }, [])

  useEffect(() => {
    const move = (event) => setCursor({ x: event.clientX, y: event.clientY, visible: true })
    const hide = () => setCursor((current) => ({ ...current, visible: false }))
    window.addEventListener('pointermove', move)
    window.addEventListener('blur', hide)
    return () => { window.removeEventListener('pointermove', move); window.removeEventListener('blur', hide) }
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return <div ref={root} className="site-shell">
    {loading && <div className={`preloader ${exiting ? 'is-exiting' : ''}`} aria-label="Loading portfolio">
      <span className="preloader-mark">Shreyas<span>®</span></span>
      <span className="preloader-note">A PORTFOLIO IN THE MAKING</span>
      <span className="preloader-count">{String(progress).padStart(3, '0')}<small>%</small></span>
      <div className="preloader-line"><i style={{ transform: `scaleX(${progress / 100})` }} /></div>
    </div>}
    <div className={`custom-cursor ${cursor.visible ? 'is-visible' : ''}`} style={{ '--cursor-x': `${cursor.x}px`, '--cursor-y': `${cursor.y}px` }} aria-hidden="true" />

    <header className="site-header">
      <a className="wordmark" href="#top" onClick={closeMenu} aria-label="Shreyas Jadhav, home">Shreyas Jadhav<span>®</span></a>
      <a className="availability" href="https://linkedin.com/in/shreyas-jadhav-505705328" target="_blank" rel="noreferrer"><i /> OPEN TO OPPORTUNITIES</a>
      <button className={`menu-toggle ${menuOpen ? 'is-open' : ''}`} onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label="Toggle navigation">
        <span /> <span /> <b>{menuOpen ? 'CLOSE' : 'MENU'}</b>
      </button>
      <nav className={`nav-panel ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
        <a href="#about" onClick={closeMenu}>About <span>01</span></a><a href="#work" onClick={closeMenu}>Work <span>02</span></a><a href="#skills" onClick={closeMenu}>Capabilities <span>03</span></a><a href="#contact" onClick={closeMenu}>Contact <span>04</span></a>
      </nav>
    </header>

    <main id="top">
      <section ref={heroRef} className="hero" aria-labelledby="hero-title">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-content">
          <div className="hero-kicker"><span>INDEPENDENT DEVELOPER</span><span>BASED IN INDIA · 2026</span></div>
          <h1 id="hero-title" className="hero-title">Designing<br />the <em>digital</em><br />in-between<span className="title-period">.</span></h1>
          <div className="hero-lower">
            <div className="hero-copy"><span className="eyebrow">SHREYAS JADHAV — DEVELOPER & CREATIVE</span><p>I build thoughtful digital experiences at the intersection of <span>engineering and imagination.</span></p><div className="hero-contact-links"><a href="mailto:shreyasjadhavv4800@gmail.com">shreyasjadhavv4800@gmail.com <Arrow diagonal /></a><a href="tel:+917709914800">+91 77099 14800 <Arrow diagonal /></a></div></div>
            <a href="#work" className="round-cta" aria-label="Explore selected work"><span>EXPLORE<br />SELECTED WORK</span><Arrow /></a>
          </div>
        </div>
        <div className="hero-object" aria-hidden="true">
          <div className="orbit orbit-one"><i /><i /><i /></div><div className="orbit orbit-two"><i /><i /></div>
          <div className="hero-orb"><span className="orb-glint" /><span className="orb-line" /><span className="orb-core">SHREYAS</span></div>
          <span className="orb-caption">FORM / FUNCTION / FEELING</span>
        </div>
        <div className="hero-foot"><span>SCROLL TO EXPLORE <i>↓</i></span><span>PORTFOLIO — 2026</span></div>
        <div className="hero-side-note">CREATIVE CODE, BUILT WITH INTENTION</div>
      </section>

      <section id="about" className="about section-pad">
        <div className="section-heading" data-reveal><span className="section-index">01 / A LITTLE CONTEXT</span><span className="section-rule" /><span className="section-aside">THE PERSON BEHIND THE PIXELS</span></div>
        <div className="about-layout">
          <div className="about-side" data-reveal><span className="about-stamp">✳<br /><small>CODE WITH<br />CURIOSITY</small></span><span className="about-location">KOLHAPUR, INDIA<br />16°42' N — 74°14' E</span></div>
          <div className="about-main" data-reveal><h2>Curious by nature.<br />A <em>builder</em> by choice.</h2><div className="about-text"><p>I’m Shreyas, a full stack developer and creative developer in the making. I care about how things work, how they feel, and the small details that make an experience stay with you.</p><p>Currently studying Computer Science & Engineering at Sharad Institute of Technology College of Engineering. I’m drawn to expressive interfaces, well-crafted interactions and the problem-solving underneath them.</p></div><div className="about-meta"><span><b>01</b> THINK IN SYSTEMS</span><span><b>02</b> SWEAT THE DETAILS</span><span><b>03</b> STAY CURIOUS</span></div></div>
        </div>
      </section>

      <section id="work" className="work section-pad">
        <div className="section-heading" data-reveal><span className="section-index">02 / SELECTED WORK</span><span className="section-rule" /><span className="section-aside">A FEW THINGS MADE WITH INTENT</span></div>
        <div className="work-intro" data-reveal><h2>Ideas made<br /><em>tangible.</em></h2><p>A selection of experiments and projects — each one a chance to learn by making.</p></div>
        <div className="project-list">{projects.map((project) => <article className="project" key={project.number} data-reveal>
          <a className="project-visual-link" href={project.live} target="_blank" rel="noreferrer" aria-label={`Visit ${project.title} live site`}><ProjectArtwork art={project.art} /><span className="project-open">VISIT LIVE SITE <Arrow diagonal /></span></a>
          <div className="project-info"><div className="project-title-row"><span className="project-number">{project.number} / {project.year}</span><h3>{project.title}<span>.</span></h3><span className="project-type">{project.type}</span></div><p>{project.description}</p><div className="project-bottom"><div className="tag-list">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div><div className="project-links"><a className="text-link" href={`https://github.com/Shreyas4800/${project.repo}`} target="_blank" rel="noreferrer">GITHUB REPOSITORY <Arrow diagonal /></a><a className="text-link" href={project.live} target="_blank" rel="noreferrer">LIVE SITE <Arrow diagonal /></a></div></div></div>
        </article>)}</div>
        <div className="work-foot" data-reveal><span>MORE EXPERIMENTS & REPOSITORIES</span><a href="https://github.com/Shreyas4800?tab=repositories" target="_blank" rel="noreferrer">EXPLORE GITHUB <Arrow diagonal /></a></div>
      </section>

      <section id="skills" className="skills section-pad">
        <div className="section-heading" data-reveal><span className="section-index">03 / THE TOOLKIT</span><span className="section-rule" /><span className="section-aside">TOOLS ARE ONLY THE BEGINNING</span></div>
        <div className="skills-layout">
          <div className="skills-heading" data-reveal><h2>Fluent in<br /><em>possibility.</em></h2><p>A growing set of tools for turning ideas into clear, considered experiences.</p><span className="skills-asterisk">✳</span></div>
          <div className="skill-accordion" data-reveal>{skillGroups.map((group, index) => <button className={`skill-row ${activeSkill === index ? 'is-active' : ''}`} key={group.id} onClick={() => setActiveSkill(index)} aria-expanded={activeSkill === index}>
            <span className="skill-top"><span className="skill-id">{group.id}</span><span className="skill-name">{group.title}</span><span className="skill-plus">{activeSkill === index ? '−' : '+'}</span></span><span className="skill-items">{group.items}</span>
          </button>)}</div>
        </div>
        <div className="skill-note" data-reveal><span>✳</span><p>I don’t measure skill in percentages.<br />I measure it in things made, lessons learned, and what comes next.</p></div>
      </section>

      <section className="playground" data-reveal>
        <div className="playground-noise" aria-hidden="true" /><span className="section-index">04 / A SMALL INTERACTION</span><h2>Move your<br /><em>cursor.</em></h2><p>A little reminder: the details have a way of finding you.</p><div className="playground-orbit"><i /><b>✳</b><span>MOVE TO EXPLORE</span></div><span className="playground-foot">INTERACTION IS A FORM OF COMMUNICATION.</span>
      </section>

      <section className="journey section-pad">
        <div className="section-heading" data-reveal><span className="section-index">05 / THE JOURNEY SO FAR</span><span className="section-rule" /><span className="section-aside">ALWAYS IN PROGRESS</span></div>
        <div className="journey-content" data-reveal><div className="journey-title"><h2>Learning<br />to <em>make.</em></h2><p>Every project starts with a question. The work is in staying curious long enough to find a better one.</p></div><div className="timeline"><div className="timeline-row"><span>2023 — 2027</span><div><h3>B.Tech · Computer Science & Engineering</h3><p>Sharad Institute of Technology College of Engineering (SITCOE)</p></div><i /></div><div className="timeline-row"><span>CERTIFICATION</span><div><h3>Microsoft Azure Fundamentals · AZ-900</h3><p>Cloud concepts, core services and Azure architecture fundamentals.</p></div><i /></div><div className="timeline-row"><span>CERTIFICATION</span><div><h3>Microsoft Azure Developer Associate · AZ-204</h3><p>Developing solutions on Microsoft Azure.</p></div><i /></div></div></div>
      </section>

      <footer id="contact" className="contact">
        <div className="contact-top"><span className="section-index">06 / YOUR TURN</span><span>HAVE A GOOD ONE IN MIND?</span></div><div className="contact-main"><h2>Let’s make<br /><em>something</em><br />matter<span>.</span></h2><a className="contact-circle" href="mailto:shreyasjadhavv4800@gmail.com"><span>SAY HELLO<br />LET’S TALK</span><Arrow diagonal /></a></div>
        <div className="contact-methods"><a className="contact-method email-method" href="mailto:shreyasjadhavv4800@gmail.com"><span className="method-label">WRITE A NOTE</span><span className="method-value">shreyasjadhavv4800@gmail.com <Arrow diagonal /></span></a><a className="contact-method phone-method" href="tel:+917709914800"><span className="method-label">GIVE ME A CALL</span><span className="method-value">+91 77099 14800 <Arrow diagonal /></span></a></div>
        <div className="contact-bottom"><div className="social-links"><a href="https://github.com/Shreyas4800" target="_blank" rel="noreferrer">GITHUB <Arrow diagonal /></a><a href="https://linkedin.com/in/shreyas-jadhav-505705328" target="_blank" rel="noreferrer">LINKEDIN <Arrow diagonal /></a></div><span>DESIGNED & BUILT BY SHREYAS JADHAV · 2026</span></div>
      </footer>
    </main>
  </div>
}

export default App
