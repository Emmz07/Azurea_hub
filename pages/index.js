import Hero from '../components/Hero'
import About from '../components/About'
import Menu from '../components/Menu'
import Events from '../components/Events'
import Gallery from '../components/Gallery'
import Contact from '../components/Contact'

export default function Home(){
  return (
    <main className="min-h-screen">
      <Hero />
      <section id="about" className="py-20">
        <About />
      </section>
      <section id="menu" className="py-20">
        <Menu />
      </section>
      <section id="events" className="py-20 bg-[rgba(255,255,255,0.01)]">
        <Events />
      </section>
      <section id="gallery" className="py-20">
        <Gallery />
      </section>
      <section id="contact" className="py-20 bg-[rgba(255,255,255,0.01)]">
        <Contact />
      </section>
    </main>
  )
}
