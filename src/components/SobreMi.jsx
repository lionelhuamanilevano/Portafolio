import { perfil, sobreMi, sobreMiDestacados } from '../data.js'
import useScrollReveal from '../hooks/useScrollReveal.js'

export default function SobreMi() {
  const ref = useScrollReveal()

  return (
    <section id="sobre-mi">
      <div className="container reveal" ref={ref}>
        <h2 className="section-title">Sobre <span>mí</span></h2>

        <div className="about-layout">
          {/* Columna izquierda: texto */}
          <div className="about-text">
            <p className="about-quien">¿Quién soy?</p>
            {sobreMi.map((parrafo, i) => (
              <p key={i}>{parrafo}</p>
            ))}
            <p className="about-ubicacion">
              <span aria-hidden="true">📍</span>
              <strong>Ubicación:</strong> {perfil.ubicacion}
            </p>
          </div>

          {/* Columna derecha: tarjetas destacadas */}
          <div className="about-cards">
            {sobreMiDestacados.map((d) => (
              <div className="about-card" key={d.titulo}>
                <span className="about-card-icon" aria-hidden="true">{d.icono}</span>
                <strong>{d.titulo}</strong>
                <span>{d.subtitulo}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
