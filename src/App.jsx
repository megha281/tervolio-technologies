import Navbar from './components/Navbar.jsx'
<<<<<<< HEAD
import { useEffect } from 'react'
import Hero from './components/Hero.jsx'
import Services from './components/Services.jsx'
=======
import Hero from './components/Hero.jsx'
import Services from './components/Services.jsx'
import Projects from './components/Projects.jsx'
>>>>>>> 4fa2ab82fc4df8a023aba5ca3965520bd85e96ff
import About from './components/About.jsx'
import Process from './components/Process.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
<<<<<<< HEAD
import WhyChoose from './components/WhyChoose.jsx'
import Products from './components/Products.jsx'

export default function App() {
  useEffect(() => {
    const targets = document.querySelectorAll(
      '.section-head, .service, .principles div, .step, .steps li, .contact-grid, .reason-card'
    )
    targets.forEach((target) => target.classList.add('reveal'))

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      targets.forEach((target) => target.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 }
    )

    targets.forEach((target) => observer.observe(target))
    return () => observer.disconnect()
  }, [])

=======

export default function App() {
>>>>>>> 4fa2ab82fc4df8a023aba5ca3965520bd85e96ff
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Navbar />
      <main id="main">
        <Hero />
<<<<<<< HEAD
        <About />
        <Services />
        <WhyChoose />
        <Products />
=======
        <Services />
        <Projects />
        <About />
>>>>>>> 4fa2ab82fc4df8a023aba5ca3965520bd85e96ff
        <Process />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
