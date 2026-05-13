export default function Section({ command, arg, children }) {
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
