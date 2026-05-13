import Section from '../components/Section'
import { ABOUT, INTENTIONS } from '../data'

export default function About() {
  return (
    <>
      <Section command="whoami">
        {ABOUT.map((line, i) => (
          <p key={i}>{line}</p>
        ))}
      </Section>

      <Section command="cat" arg="./intentions.md">
        {INTENTIONS.map((line, i) => (
          <p key={i}>{line}</p>
        ))}
      </Section>
    </>
  )
}
