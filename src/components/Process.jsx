import { PROCESS } from '../data/content.js'

export default function Process() {
  return (
    <section id="process" className="section process-section">
      <div className="container">
        <div className="section-head">
          <div>
            <p className="eyebrow">A clear process</p>
            <h2>Good work, thoughtfully delivered.</h2>
          </div>
          <p>Four clear steps from first conversation to a live product.</p>
        </div>
        <ol className="steps">
          {PROCESS.map((s, i) => (
            <li key={s.title}>
              <span className="step-num">{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
