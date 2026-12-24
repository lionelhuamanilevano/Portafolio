import { useState, useEffect } from 'react'

export default function Navbar({ nombre }) {
  const [abierto, setAbierto] = useState(false)

  const enlaces = [
    { id: 'sobre-mi',    texto: 'Sobre mí' },
    { id: 'habilidades', texto: 'Habilidades' },
    { id: 'proyectos',   texto: 'Proyectos' },
    { id: 'certificados',texto: 'Certificados' },
    { id: 'contacto',    texto: 'Contacto' },
  ]

  // Cierra el menú al cambiar de ruta o hacer clic fuera
  useEffect(() => {
    if (!abierto) return
    const cerrar = () => setAbierto(false)
    window.addEventListener('hashchange', cerrar)
    return () => window.removeEventListener('hashchange', cerrar)
  }, [abierto])

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="#inicio" className="logo">lionel<span>.dev</span></a>

        {/* Menú escritorio */}
        <nav className="nav-desktop">
          <ul className="nav-links">
            {enlaces.map((e) => (
              <li key={e.id}><a href={`#${e.id}`}>{e.texto}</a></li>
            ))}
          </ul>
        </nav>

        {/* Botón hamburguesa (solo móvil) */}
        <button
          className={`hamburger${abierto ? ' is-open' : ''}`}
          onClick={() => setAbierto((v) => !v)}
          aria-label="Abrir menú"
          aria-expanded={abierto}
        >
          <span /><span /><span />
        </button>
      </div>

      {/* Menú móvil desplegable */}
      <nav className={`nav-mobile${abierto ? ' is-open' : ''}`}>
        <ul>
          {enlaces.map((e) => (
            <li key={e.id}>
              <a href={`#${e.id}`} onClick={() => setAbierto(false)}>{e.texto}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
