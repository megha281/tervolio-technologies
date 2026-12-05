import { WHY_TERVOLIO } from '../data/content.js'

export default function WhyChoose() {
  return (
    <section className="section why-section">
      <div className="container">
        <div className="section-head">
          <div>
            <p className="eyebrow">Why Tervolio</p>
            <h2>Considered work.<br />Clear communication.</h2>
          </div>
          <p>Good technology is more than what ships. It is the care, clarity and collaboration behind it.</p>
        </div>
        <ul className="reason-list">
          {WHY_TERVOLIO.map((item) => (
            <li className="reason-card" key={item.number}>
              <span>{item.number}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
