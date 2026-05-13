import { SITE } from '../data'

export default function Footer() {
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
            <a href={github} target="_blank" rel="noreferrer noopener">github</a>
          )}
          {other && (
            <a href={other} target="_blank" rel="noreferrer noopener">elsewhere</a>
          )}
        </div>
      </div>
    </footer>
  )
}
