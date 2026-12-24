export default function DetalleProyecto({ proyecto, contexto }) {
  return (
    <main className="detalle">
      <div className="container">
        <a className="volver" href="#proyectos">← Volver a proyectos</a>

        <p className="detalle-contexto">{contexto}</p>
        <h1 className="detalle-title">{proyecto.titulo}</h1>

        <div className="detalle-thumb">
          {proyecto.imagen && proyecto.imagen !== '' ? (
            <img src={proyecto.imagen} alt={`Vista previa de ${proyecto.titulo}`} />
          ) : (
            'Vista previa no disponible'
          )}
        </div>

        <div className="tags">
          {proyecto.tags.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>

        <section className="detalle-body">
          <h2>Descripción</h2>
          <p>{proyecto.descripcion}</p>

          {proyecto.detalles?.length > 0 && (
            <>
              <h2>Más sobre el proyecto</h2>
              {proyecto.detalles.map((parrafo, i) => (
                <p key={i}>{parrafo}</p>
              ))}
            </>
          )}

          {proyecto.logros?.length > 0 && (
            <>
              <h2>Lo que logré</h2>
              <ul>
                {proyecto.logros.map((logro, i) => (
                  <li key={i}>{logro}</li>
                ))}
              </ul>
            </>
          )}
        </section>

        <div className="detalle-actions">
          {proyecto.url && proyecto.url !== '#' && (
            <a className="btn btn-primary" href={proyecto.url} target="_blank" rel="noopener noreferrer">
              Ver sitio en vivo
            </a>
          )}
          {proyecto.repoUrl && (
            <a className="btn btn-outline" href={proyecto.repoUrl} target="_blank" rel="noopener noreferrer">
              Ver código en GitHub
            </a>
          )}
        </div>
      </div>
    </main>
  )
}
