import Section from '../components/Section'
import { PROJECTS } from '../data'

export default function Projects() {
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
      <div className="project-perm" aria-hidden="true">drwxr-xr-x</div>
      <div className="project-main">
        <div className="project-name">{name}/</div>
        <div className="project-desc">{desc}</div>
      </div>
      <div className="project-tags">
        {status === 'active' && <span className="tag active">active</span>}
        {status && status !== 'active' && <span className={`tag ${status}`}>{status}</span>}
        {tags.map((t) => (
          <span key={t} className="tag">{t}</span>
        ))}
      </div>
    </>
  )

  if (href) {
    return (
      <a className="project project-link" href={href} target="_blank" rel="noreferrer noopener">
        {content}
      </a>
    )
  }
  return <div className="project">{content}</div>
}
