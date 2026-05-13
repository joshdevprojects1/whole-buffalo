import { Link } from 'react-router-dom'
import Section from '../components/Section'
import Weather from '../components/Weather'
import { SITE } from '../data'

export default function Home() {
  return (
    <>
      <section className="hero fade-in">
        <div className="hero-mark">// {SITE.handle}</div>
        <h1 className="hero-title">
          whole<span className="slash">-</span>buffalo
        </h1>
        <p className="hero-tag">{SITE.tagline}</p>
      </section>

      <Section command="weather" arg="--current">
        <Weather />
      </Section>

      <Section command="cat" arg="./welcome.md">
        <p>
          This site is a record of small projects and the thinking behind them.{' '}
          <Link to="/about">Read about why</Link>, or{' '}
          <Link to="/projects">see what I'm working on</Link>.
        </p>
      </Section>
    </>
  )
}
