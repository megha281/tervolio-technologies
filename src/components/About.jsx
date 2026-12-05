import { PRINCIPLES } from '../data/content.js'

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container about-grid">
        <div>
          <h2>Technology that earns its place</h2>
          <p className="lead">
<<<<<<< HEAD
            Tervolio Technologies partners with businesses to create useful digital
            experiences. We bring design, development and clear communication together
            to turn an idea into something people can use.
          </p>
          <div className="about-belief">
            <div><span>Our vision</span><p>A world where every good idea has the digital tools to make a difference.</p></div>
            <div><span>Our mission</span><p>Make technology approachable, purposeful and ready for what comes next.</p></div>
          </div>
=======
            Tervolio Technologies is a new company focused on useful technology, clean
            design and practical digital solutions. We build websites and software for
            people who want something that works, looks professional and is easy to
            keep running.
          </p>
>>>>>>> 4fa2ab82fc4df8a023aba5ca3965520bd85e96ff
        </div>
        <dl className="principles">
          {PRINCIPLES.map((p) => (
            <div key={p.title}>
              <dt>{p.title}</dt>
              <dd>{p.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
