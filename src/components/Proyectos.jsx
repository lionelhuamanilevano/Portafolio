import { mallaProyectos } from '../data.js'

// Tarjeta resumen: al hacer clic navega al detalle interno (#/proyecto/:id).
// Los enlaces al sitio en vivo y al código están en la página de detalle.
function ProjectCard({ proyecto }) {
  return (
    <article className="project-card">
      <a className="project-thumb" href={`#/proyecto/${proyecto.id}`} aria-label={`Ver detalle de ${proyecto.titulo}`}>
        {proyecto.imagen && proyecto.imagen !== '' ? (
          <img src={proyecto.imagen} alt={`Vista previa de ${proyecto.titulo}`} />
        ) : (
          'Vista previa no disponible'
        )}
      </a>
      <div className="project-body">
        <h3>{proyecto.titulo}</h3>
        <p>{proyecto.resumen}</p>
        <div className="tags">
          {proyecto.tags.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
        <a className="project-links" href={`#/proyecto/${proyecto.id}`}>
          Ver detalle →
        </a>
      </div>
    </article>
  )
}

export default function Proyectos() {
  return (
    <section id="proyectos">
      <div className="container">
        <h2 className="section-title">Pro<span>yectos</span></h2>

        {mallaProyectos.map((anio) => (
          <div className="anio-bloque" key={anio.anio}>
            <h3 className="anio-title">{anio.anio}</h3>

            {anio.periodos.map((periodo) => (
              <div className="semestre-bloque" key={`${anio.anio}-${periodo.periodo}`}>
                <h4 className="semestre-title">{periodo.periodo}</h4>
                <div className="projects-grid">
                  {periodo.proyectos.map((p) => (
                    <ProjectCard key={p.id} proyecto={p} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}
