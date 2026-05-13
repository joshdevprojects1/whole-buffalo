import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { SITE } from '../data'

const TABS = [
  { to: '/', label: '~/', end: true },
  { to: '/about', label: '~/about' },
  { to: '/projects', label: '~/projects' },
]

export default function Titlebar() {
  const [time, setTime] = useState(() => fmt(new Date()))

  useEffect(() => {
    const id = setInterval(() => setTime(fmt(new Date())), 1000 * 30)
    return () => clearInterval(id)
  }, [])

  return (
    <header className="titlebar">
      <div className="titlebar-row titlebar-row-top">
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
      </div>
      <nav className="tabs" aria-label="Main">
        {TABS.map((t) => (
          <NavLink
            key={t.to}
            to={t.to}
            end={t.end}
            className={({ isActive }) => `tab${isActive ? ' tab-active' : ''}`}
          >
            {t.label}
          </NavLink>
        ))}
      </nav>
    </header>
  )
}

function fmt(d) {
  const h = String(d.getHours()).padStart(2, '0')
  const m = String(d.getMinutes()).padStart(2, '0')
  return `${h}:${m}`
}
