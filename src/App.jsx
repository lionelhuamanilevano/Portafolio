import { useCallback, useEffect, useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import SobreMi from './components/SobreMi.jsx'
import Habilidades from './components/Habilidades.jsx'
import Proyectos from './components/Proyectos.jsx'
import Certificados from './components/Certificados.jsx'
import Contacto from './components/Contacto.jsx'
import Footer from './components/Footer.jsx'
import DetalleProyecto from './components/DetalleProyecto.jsx'
import SplashScreen from './components/SplashScreen.jsx'
import { perfil, mallaProyectos } from './data.js'

function buscarProyecto(id) {
  for (const anio of mallaProyectos) {
    for (const periodo of anio.periodos) {
      const proyecto = periodo.proyectos.find((p) => p.id === id)
      if (proyecto) return { proyecto, contexto: `${anio.anio} · ${periodo.periodo}` }
    }
  }
  return null
}

export default function App() {
  const [splash, setSplash] = useState(true)
  const [hash, setHash] = useState(() => window.location.hash)

  const hideSplash = useCallback(() => setSplash(false), [])

  useEffect(() => {
    const onChange = () => setHash(window.location.hash)
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  const match = hash.match(/^#\/proyecto\/(.+)$/)
  const detalle = match ? buscarProyecto(match[1]) : null

  useEffect(() => { window.scrollTo(0, 0) }, [detalle?.proyecto?.id])

  return (
    <>
      {splash && <SplashScreen onDone={hideSplash} />}
      <Navbar nombre={perfil.nombre} />
      {detalle ? (
        <DetalleProyecto proyecto={detalle.proyecto} contexto={detalle.contexto} />
      ) : (
        <main>
          <Hero />
          <SobreMi />
          <Habilidades />
          <Proyectos />
          <Certificados />
          <Contacto />
        </main>
      )}
      <Footer />
    </>
  )
}
