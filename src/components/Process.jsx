import { PROCESS } from '../data/content.js'

export default function Process() {
  return (
<<<<<<< HEAD
    <section id="process" className="section process-section">
      <div className="container">
        <div className="section-head">
          <div>
            <p className="eyebrow">A clear process</p>
            <h2>Good work, thoughtfully delivered.</h2>
          </div>
=======
    <section id="process" className="section section-alt">
      <div className="container">
        <div className="section-head">
          <h2>How we work</h2>
>>>>>>> 4fa2ab82fc4df8a023aba5ca3965520bd85e96ff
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
