import { useEffect, useState } from 'react'

// ─────────────────────────────────────────────────────────────
// Edit this data to customize the site.
// ─────────────────────────────────────────────────────────────

const SITE = {
  domain: 'whole-buffalo.com',
  name: 'whole-buffalo',
  tagline: 'a workshop for things worth doing.',
  handle: '~',
  // Used in the footer
  contact: {
    email: 'hello@whole-buffalo.com',
    github: '',     // e.g. 'https://github.com/yourname'
    other: '',      // e.g. 'https://yourblog.com'
  },
}

const ABOUT = [
  `I build small, focused projects on things I find genuinely interesting — usually at the intersection of code, craft, and curiosity.`,
  `This site is a record of what I'm working on and why. The list will grow, shrink, and change as ideas earn or lose their place.`,
]

const PROJECTS = [
  {
    name: 'project-one',
    desc: 'A short description of what this project does and why it exists.',
    status: 'active',   // 'active' | 'wip' | 'paused' | 'archived'
    tags: ['rust', 'cli'],
    href: '',           // optional: link to repo or live site
  },
  {
    name: 'project-two',
    desc: 'Another project — replace this with your own. One or two sentences works best.',
    status: 'wip',
    tags: ['typescript', 'web'],
    href: '',
  },
  {
    name: 'project-three',
    desc: 'A third example. Tags and status badges are optional.',
    status: 'active',
    tags: ['python'],
    href: '',
  },
  {
    name: 'sketches',
    desc: 'Smaller experiments and unfinished ideas. Some graduate to real projects.',
    status: 'active',
    tags: ['misc'],
    href: '',
  },
]

const INTENTIONS = [
  `My goal isn't to ship the most polished thing on the internet — it's to use the whole buffalo. Every project should teach me something, leave something behind, or both.`,
  `If something here is useful to you, take it. If you want to talk about any of it, the contact link below works.`,
]

// ─────────────────────────────────────────────────────────────

function Titlebar() {
  const [time, setTime] = useState(() => formatTime(new Date()))

  useEffect(() => {
    const id = setInterval(() => setTime(formatTime(new Date())), 1000 * 30)
    return () => clearInterval(id)
  }, [])

  return (
    <header className="titlebar">
      <div className="titlebar-left">
        <div className="dots" aria-hidden="true">
          <span className="dot accent" />
          <span className="dot" />
          <span className="dot" />
        </div>
        <span className="titlebar-path">
          {SITE.name} — {SITE.domain}
        </span>
      </div>
      <div className="titlebar-right">{time}</div>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero fade-in">
      <div className="hero-mark">// {SITE.handle}</div>
      <h1 className="hero-title">
        whole<span className="slash">-</span>buffalo
      </h1>
      <p className="hero-tag">{SITE.tagline}</p>
    </section>
  )
}

function Section({ command, arg, children }) {
  return (
    <section className="section">
      <div className="prompt">
        <span className="prompt-glyph">$</span>
        <span className="prompt-cmd">
          {command}
          {arg ? <span className="arg"> {arg}</span> : null}
        </span>
      </div>
      <div className="section-body">{children}</div>
    </section>
  )
}

function About() {
  return (
    <Section command="whoami">
      {ABOUT.map((line, i) => (
        <p key={i}>{line}</p>
      ))}
    </Section>
  )
}

function Projects() {
  return (
    <Section command="ls" arg="-la ./projects">
      <ul className="projects stagger" role="list">
        {PROJECTS.map((p) => (
          <li key={p.name}>
            <Project {...p} />
          </li>
        ))}
      </ul>
    </Section>
  )
}

function Project({ name, desc, status, tags = [], href }) {
  const content = (
    <>
      <div className="project-perm" aria-hidden="true">
        drwxr-xr-x
      </div>
      <div className="project-main">
        <div className="project-name">{name}/</div>
        <div className="project-desc">{desc}</div>
      </div>
      <div className="project-tags">
        {status && status !== 'active' && (
          <span className={`tag ${status}`}>{status}</span>
        )}
        {status === 'active' && <span className="tag active">active</span>}
        {tags.map((t) => (
          <span key={t} className="tag">
            {t}
          </span>
        ))}
      </div>
    </>
  )

  if (href) {
    return (
      <a
        className="project"
        href={href}
        target="_blank"
        rel="noreferrer noopener"
        style={{ borderBottom: '1px solid var(--border)' }}
      >
        {content}
      </a>
    )
  }
  return <div className="project">{content}</div>
}

function Intentions() {
  return (
    <Section command="cat" arg="./intentions.md">
      {INTENTIONS.map((line, i) => (
        <p key={i}>{line}</p>
      ))}
    </Section>
  )
}

function Footer() {
  const { email, github, other } = SITE.contact
  return (
    <footer className="footer">
      <div className="footer-prompt">
        <span>$</span>
        <span className="cursor" aria-hidden="true" />
      </div>
      <div className="footer-meta">
        <div>© {new Date().getFullYear()} · {SITE.name}</div>
        <div className="footer-links">
          {email && <a href={`mailto:${email}`}>email</a>}
          {github && (
            <a href={github} target="_blank" rel="noreferrer noopener">
              github
            </a>
          )}
          {other && (
            <a href={other} target="_blank" rel="noreferrer noopener">
              elsewhere
            </a>
          )}
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <div className="app">
      <Titlebar />
      <main className="window">
        <Hero />
        <About />
        <Projects />
        <Intentions />
        <Footer />
      </main>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────

function formatTime(d) {
  const hh = String(d.getHours()).padStart(2, '0')
  const mm = String(d.getMinutes()).padStart(2, '0')
  return `${hh}:${mm}`
}
