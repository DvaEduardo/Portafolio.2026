import { useEffect } from 'react'
import AOS from 'aos'
import Background from './components/Background'
import Header from './components/Header'
import About from './components/About'
import Knowledge from './components/Knowledge'
import Projects from './components/Projects'
import Footer from './components/Footer'
import {
  contacto,
  hero,
  conocimientos,
  proyectosBase,
  sobreMi,
  tecnologias,
} from './data/portfolio'

function App() {
  useEffect(() => {
    AOS.init({ duration: 900, easing: 'ease-out-cubic', once: true })
  }, [])

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#f7f2ea] text-slate-900">
      <Background />
      <Header hero={hero} contacto={contacto} tecnologias={tecnologias} />
      <About
        titulo={sobreMi.titulo}
        descripcion={sobreMi.descripcion}
        highlights={sobreMi.highlights}
      />
      <Knowledge conocimientos={conocimientos} tecnologias={tecnologias} />
      <Projects proyectos={proyectosBase} />
      <Footer />
    </main>
  )
}

export default App
