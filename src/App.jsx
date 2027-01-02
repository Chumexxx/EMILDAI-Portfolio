import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useScroll, useSpring, AnimatePresence, useReducedMotion } from 'framer-motion'
import {
  profile,
  stats,
  interests,
  dualReadings,
  experience,
  education,
  honours,
  civic,
  skills,
} from './data.js'

const YEAR = new Date().getFullYear()

const NAV = [
  { id: 'preamble', label: 'Preamble' },
  { id: 'dual', label: 'Law × Code' },
  { id: 'record', label: 'Record' },
  { id: 'education', label: 'Education' },
  { id: 'civic', label: 'Civic' },
  { id: 'contact', label: 'Contact' },
]

function Reveal({ children, delay = 0, className, as = 'div' }) {
  const reduce = useReducedMotion()
  const Tag = motion[as]
  return (
    <Tag
      className={className}
      initial={reduce ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </Tag>
  )
}

function SectionHead({ number, kicker, title, children }) {
  return (
    <header className="section-head">
      <Reveal className="section-kicker">
        <span className="art">Art. {number}</span>
        <span className="rule" />
        <span>{kicker}</span>
      </Reveal>
      <Reveal as="h2" delay={0.05} className="section-title">
        {title}
      </Reveal>
      {children && (
        <Reveal delay={0.1} className="section-lede">
          {children}
        </Reveal>
      )}
    </header>
  )
}

function Arrow() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
      <path d="M3 11L11 3M11 3H4.5M11 3V9.5" stroke="currentColor" strokeWidth="1.4" fill="none" />
    </svg>
  )
}

function Evidence({ href, children = 'View evidence' }) {
  if (!href) return null
  return (
    <a className="evidence" href={href} target="_blank" rel="noreferrer">
      {children} <Arrow />
    </a>
  )
}

/* ---------------------------------- Nav ---------------------------------- */

function Nav() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  const [active, setActive] = useState('')
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    NAV.forEach((n) => {
      const el = document.getElementById(n.id)
      if (el) obs.observe(el)
    })
    return () => {
      window.removeEventListener('scroll', onScroll)
      obs.disconnect()
    }
  }, [])

  return (
    <nav className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <motion.div className="nav-progress" style={{ scaleX }} />
      <div className="nav-inner">
        <a href="#top" className="nav-mark" onClick={() => setOpen(false)}>
          <span className="mark-initials">C.O.</span>
          <span className="mark-sub">Law · Code · Governance</span>
        </a>
        <button className="nav-toggle" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <span />
          <span />
        </button>
        <ul className={`nav-links ${open ? 'is-open' : ''}`}>
          {NAV.map((n) => (
            <li key={n.id}>
              <a href={`#${n.id}`} className={active === n.id ? 'is-active' : ''} onClick={() => setOpen(false)}>
                {n.label}
              </a>
            </li>
          ))}
          <li>
            <a className="nav-cv" href={profile.cv} target="_blank" rel="noreferrer">
              CV <Arrow />
            </a>
          </li>
        </ul>
      </div>
    </nav>
  )
}

/* ---------------------------------- Hero --------------------------------- */

function RotatingWord() {
  const words = ['data protection', 'platform governance', 'cross-border data', 'AI sovereignty']
  const [i, setI] = useState(0)
  const reduce = useReducedMotion()
  useEffect(() => {
    if (reduce) return
    const t = setInterval(() => setI((x) => (x + 1) % words.length), 2600)
    return () => clearInterval(t)
  }, [reduce, words.length])
  return (
    <span className="rotator">
      <AnimatePresence mode="wait">
        <motion.em
          key={words[i]}
          initial={{ y: '60%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: '-60%', opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          {words[i]}
        </motion.em>
      </AnimatePresence>
    </span>
  )
}

function Hero() {
  const ease = [0.16, 1, 0.3, 1]
  return (
    <section className="hero" id="top">
      <div className="hero-grid">
        <div className="hero-copy">
          <motion.p
            className="eyebrow"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <span className="dot" /> {profile.credentials} — Law Graduate & Software Engineer — {profile.location}
          </motion.p>
          <h1 className="hero-name">
            {[profile.firstName, profile.lastName].map((w, i) => (
              <span className="line" key={w}>
                <motion.span
                  initial={{ y: '105%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1.1, delay: 0.15 + i * 0.12, ease }}
                >
                  {w}
                  {i === 1 && <span className="accent-dot">.</span>}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.p
            className="hero-thesis"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6, ease }}
          >
            I build the systems that hold people’s data, money and identity —
            and I study the law that should govern them. My work sits where{' '}
            <RotatingWord /> meets working code.
          </motion.p>
          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.75, ease }}
          >
            <a href="#dual" className="btn btn--ink">
              Read the work
            </a>
            <a href={profile.cv} className="btn btn--ghost" target="_blank" rel="noreferrer">
              Download CV <Arrow />
            </a>
          </motion.div>
        </div>

        <motion.aside
          className="hero-card"
          initial={{ opacity: 0, y: 30, rotate: 1.5 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 1.2, delay: 0.4, ease }}
        >
          <div className="portrait">
            <img src={profile.portrait} alt={profile.name} width="640" height="640" />
          </div>
          <dl className="hero-facts">
            <div>
              <dt>Full name</dt>
              <dd>Obasi Chukwuemeka Ude</dd>
            </div>
            <div>
              <dt>Currently</dt>
              <dd>Founding Engineer, FixPro</dd>
            </div>
            <div>
              <dt>Bar training</dt>
              <dd>Nigerian Law School, completed 2026 (result awaited)</dd>
            </div>
            <div>
              <dt>Worked with teams in</dt>
              <dd>Lagos · Abuja · Berlin · England</dd>
            </div>
            <div>
              <dt>Seeking</dt>
              <dd>Postgraduate study in global digital regulation</dd>
            </div>
          </dl>
          <div className="seal" aria-hidden="true">
            <svg viewBox="0 0 120 120">
              <defs>
                <path id="circ" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
              </defs>
              <text>
                <textPath href="#circ">LEX · CODEX · DATA · GOVERNANCE · LEX · CODEX · DATA · </textPath>
              </text>
              <text x="60" y="68" textAnchor="middle" className="seal-mid">
                §
              </text>
            </svg>
          </div>
        </motion.aside>
      </div>
      <a href="#preamble" className="scroll-cue" aria-label="Scroll">
        <span />
      </a>
    </section>
  )
}

/* ---------------------------------- Stats -------------------------------- */

function Counter({ value, suffix }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const reduce = useReducedMotion()
  const [n, setN] = useState(reduce ? value : 0)
  useEffect(() => {
    if (!inView || reduce) return
    let raf
    const start = performance.now()
    const tick = (t) => {
      const p = Math.min(1, (t - start) / 1400)
      setN(Math.round(value * (1 - Math.pow(1 - p, 3))))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, value, reduce])
  return (
    <span ref={ref}>
      {n}
      <span className="stat-suffix">{suffix}</span>
    </span>
  )
}

function Stats() {
  return (
    <section className="stats" aria-label="Selected outcomes">
      {stats.map((s, i) => (
        <Reveal key={s.label} delay={i * 0.06} className="stat">
          <div className="stat-value">
            <Counter value={s.value} suffix={s.suffix} />
          </div>
          <p className="stat-label">{s.label}</p>
        </Reveal>
      ))}
    </section>
  )
}

/* -------------------------------- Preamble ------------------------------- */

function Preamble() {
  return (
    <section className="section" id="preamble">
      <SectionHead number="I" kicker="Preamble" title={<>Two disciplines, <em>one question.</em></>} />
      <div className="preamble-grid">
        <Reveal className="preamble-text">
          <p className="dropcap">
            I trained in law and work as a software engineer. For the past two years I have been
            building the parts of digital platforms that regulation cares about most: identity
            verification, payments, access control, audit trails and AI assistants that talk to real
            users.
          </p>
          <p>
            That work keeps returning me to the same question:{' '}
            <strong>how do legal obligations become system behaviour</strong> — and who decides,
            when a platform built in one country processes the data of people in another?
          </p>
          <p>
            I am applying to deepen this interdisciplinary expertise through postgraduate study in
            global digital regulation, bringing the perspective of someone who has contributed to
            platform policy and written the code that enforces it.
          </p>
        </Reveal>
        <div className="interests">
          {interests.map((it, i) => (
            <Reveal key={it.title} delay={i * 0.08} className="interest">
              <span className="interest-num">{String(i + 1).padStart(2, '0')}</span>
              <h3>{it.title}</h3>
              <p>{it.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ------------------------------ Dual reading ----------------------------- */

function DualReading() {
  const [active, setActive] = useState(dualReadings[0].id)
  const [mode, setMode] = useState('law')
  const item = dualReadings.find((d) => d.id === active)

  return (
    <section className="dual" id="dual">
      <div className="dual-inner">
        <SectionHead
          number="II"
          kicker="Law × Code"
          title={<>Every principle has <em>two readings.</em></>}
        >
          Regulation describes what a system must do. Engineering decides whether it actually does.
          Below, four things I have built — each read once as a legal norm and once as code.
        </SectionHead>

        <Reveal className="dual-tabs" delay={0.1}>
          {dualReadings.map((d, i) => (
            <button
              key={d.id}
              className={`dual-tab ${active === d.id ? 'is-active' : ''}`}
              onClick={() => setActive(d.id)}
            >
              <span className="dual-tab-num">0{i + 1}</span>
              {d.tag}
            </button>
          ))}
        </Reveal>

        <Reveal className="dual-stage" delay={0.15}>
          <div className="dual-meta">
            <p className="dual-context">{item.context}</p>
            <h3 className="dual-principle">{item.principle}</h3>
            <p className="dual-citation">{item.citation}</p>
            <p className="dual-practice">{item.practice}</p>
            <div className="mode-switch" role="tablist" aria-label="Reading mode">
              <button role="tab" aria-selected={mode === 'law'} className={mode === 'law' ? 'on' : ''} onClick={() => setMode('law')}>
                Read as law
              </button>
              <button role="tab" aria-selected={mode === 'code'} className={mode === 'code' ? 'on' : ''} onClick={() => setMode('code')}>
                Read as code
              </button>
              <span className={`mode-pill ${mode === 'code' ? 'is-right' : ''}`} />
            </div>
          </div>

          <div className="dual-panel">
            <AnimatePresence mode="wait">
              {mode === 'law' ? (
                <motion.blockquote
                  key={`${item.id}-law`}
                  className="clause"
                  initial={{ opacity: 0, rotateX: -8, y: 12 }}
                  animate={{ opacity: 1, rotateX: 0, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                >
                  <span className="clause-mark">“</span>
                  <p>{item.clause}</p>
                  <footer>{item.citation.replace('cf. ', '')} — paraphrased</footer>
                </motion.blockquote>
              ) : (
                <motion.pre
                  key={`${item.id}-code`}
                  className="code"
                  initial={{ opacity: 0, rotateX: -8, y: 12 }}
                  animate={{ opacity: 1, rotateX: 0, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="code-bar">
                    <i />
                    <i />
                    <i />
                    <span>{item.id}.ts — illustrative</span>
                  </div>
                  <code>
                    {item.code.split('\n').map((line, i) => (
                      <span className={`code-line ${line.trim().startsWith('//') ? 'is-comment' : ''}`} key={i}>
                        <span className="ln">{i + 1}</span>
                        {line}
                      </span>
                    ))}
                  </code>
                </motion.pre>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* --------------------------------- Record -------------------------------- */

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'engineering', label: 'Engineering' },
  { id: 'law', label: 'Legal' },
  { id: 'research', label: 'Research' },
]

function Record() {
  const [filter, setFilter] = useState('all')
  const [openIdx, setOpenIdx] = useState(0)
  const list = experience.filter((e) => filter === 'all' || e.kind === filter)

  return (
    <section className="section" id="record">
      <SectionHead number="III" kicker="Professional record" title={<>A record in <em>both</em> chambers.</>}>
        Engineering roles across Nigeria, Germany and the United Kingdom, alongside a
        litigation internship in Lagos and virtual legal programmes with Omaplex and Clifford Chance.
      </SectionHead>

      <Reveal className="filters">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            className={filter === f.id ? 'is-active' : ''}
            onClick={() => {
              setFilter(f.id)
              setOpenIdx(0)
            }}
          >
            {f.label}
            <sup>{f.id === 'all' ? experience.length : experience.filter((e) => e.kind === f.id).length}</sup>
          </button>
        ))}
      </Reveal>

      <motion.ol className="timeline" layout>
        <AnimatePresence initial={false}>
          {list.map((e, i) => {
            const isOpen = openIdx === i
            return (
              <motion.li
                key={e.org + e.role}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
                className={`entry entry--${e.kind} ${isOpen ? 'is-open' : ''}`}
              >
                <button className="entry-head" onClick={() => setOpenIdx(isOpen ? -1 : i)} aria-expanded={isOpen}>
                  <span className="entry-period">{e.period}</span>
                  <span className="entry-title">
                    <span className="entry-role">{e.role}</span>
                    <span className="entry-org">
                      {e.org}
                      {e.featured && <span className="badge">Current</span>}
                    </span>
                  </span>
                  <span className="entry-place">{e.place}</span>
                  <span className="entry-kind">{e.kind === 'law' ? 'Legal' : e.kind === 'research' ? 'Research' : 'Engineering'}</span>
                  <span className="entry-plus" aria-hidden="true" />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      className="entry-body"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <div className="entry-body-inner">
                        <p className="entry-summary">{e.summary}</p>
                        <ul>
                          {e.points.map((p) => (
                            <li key={p}>{p}</li>
                          ))}
                        </ul>
                        <Evidence href={e.link}>Reference / certificate</Evidence>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.li>
            )
          })}
        </AnimatePresence>
      </motion.ol>

      <Reveal className="skills">
        {skills.map((s) => (
          <div className="skill-group" key={s.group}>
            <h4>{s.group}</h4>
            <ul>
              {s.items.map((it) => (
                <li key={it}>{it}</li>
              ))}
            </ul>
          </div>
        ))}
      </Reveal>
    </section>
  )
}

/* -------------------------------- Education ------------------------------ */

function Education() {
  return (
    <section className="section section--paper" id="education">
      <SectionHead number="IV" kicker="Education & honours" title={<>Formation.</>} />
      <div className="edu-grid">
        {education.map((ed, i) => (
          <Reveal key={ed.title} delay={i * 0.08} className="edu-card">
            <div className="edu-top">
              <span className="edu-period">{ed.period}</span>
              <span className="edu-eqf">{ed.eqf}</span>
            </div>
            <h3>{ed.title}</h3>
            <p className="edu-org">
              {ed.org} · {ed.place}
            </p>
            <p className="edu-detail">{ed.detail}</p>
            {ed.grade && <p className="edu-grade">{ed.grade}</p>}
            {ed.thesis && (
              <div className="thesis">
                <span>Dissertation</span>
                <p>“{ed.thesis}”</p>
                <Evidence href={ed.thesisLink}>Verify on national repository</Evidence>
              </div>
            )}
            {ed.note && <p className="edu-note">{ed.note}</p>}
          </Reveal>
        ))}
      </div>

      <div className="honours">
        <Reveal as="h3" className="honours-title">
          Honours & awards
        </Reveal>
        <ul>
          {honours.map((h, i) => (
            <Reveal as="li" key={h.title} delay={i * 0.05} className="honour">
              <span className="honour-year">{h.year}</span>
              <span className="honour-text">
                <strong>{h.title}</strong>
                <span>{h.org}</span>
              </span>
              <Evidence href={h.link}>Certificate</Evidence>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ---------------------------------- Civic -------------------------------- */

function Civic() {
  return (
    <section className="section" id="civic">
      <SectionHead number="V" kicker="Civic engagement" title={<>Law, <em>outside</em> the courtroom.</>}>
        Rights only matter if people know they have them. Before writing access-control policy, I
        was explaining freedom of expression to traders in Umuahia’s markets.
      </SectionHead>
      <div className="civic-grid">
        {civic.map((c, i) => (
          <Reveal key={c.role} delay={i * 0.08} className="civic-card">
            <span className="civic-period">{c.period}</span>
            <h3>{c.role}</h3>
            <p className="civic-org">{c.org}</p>
            <p>{c.body}</p>
            <Evidence href={c.link}>Photos & records</Evidence>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

/* --------------------------------- Contact ------------------------------- */

function Contact() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }
  return (
    <footer className="contact" id="contact">
      <div className="contact-inner">
        <Reveal className="section-kicker light">
          <span className="art">Art. VI</span>
          <span className="rule" />
          <span>Correspondence</span>
        </Reveal>
        <Reveal as="h2" className="contact-title" delay={0.05}>
          Let’s talk about the rules <em>and</em> the systems.
        </Reveal>
        <Reveal className="contact-actions" delay={0.1}>
          <a className="contact-email" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
          <button className="copy" onClick={copy}>
            {copied ? 'Copied ✓' : 'Copy'}
          </button>
        </Reveal>
        <Reveal className="contact-links" delay={0.15}>
          <a href={profile.github} target="_blank" rel="noreferrer">
            GitHub <Arrow />
          </a>
          {profile.linkedin && (
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn <Arrow />
            </a>
          )}
          <a href={profile.cv} target="_blank" rel="noreferrer">
            CV <Arrow />
          </a>
        </Reveal>
        <div className="colophon">
          <span>© {YEAR} {profile.name}</span>
          <span>Lagos, Nigeria — open to study in Europe</span>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <div className="grain" aria-hidden="true" />
      <Nav />
      <main>
        <Hero />
        <Stats />
        <Preamble />
        <DualReading />
        <Record />
        <Education />
        <Civic />
      </main>
      <Contact />
    </>
  )
}
