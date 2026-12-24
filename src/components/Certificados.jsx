import { certificados } from '../data.js'
import useScrollReveal from '../hooks/useScrollReveal.js'

function IconPDF() {
  return (
    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
      <polyline points="14 2 14 8 20 8"/>
      <line x1="9" y1="13" x2="15" y2="13"/>
      <line x1="9" y1="17" x2="13" y2="17"/>
    </svg>
  )
}

export default function Certificados() {
  const ref = useScrollReveal()

  const insignias  = certificados.filter((c) => c.tipo === 'insignia')
  const pdfs       = certificados.filter((c) => c.tipo === 'pdf')

  return (
    <section id="certificados">
      <div className="container reveal" ref={ref}>
        <h2 className="section-title">Certificados e <span>insignias</span></h2>

        {/* Insignias / badges con imagen */}
        <div className="cert-grid">
          {insignias.map((c) => (
            <article className="cert-card" key={c.titulo}>
              <div className="cert-thumb">
                <img src={c.imagen} alt={`${c.titulo} — ${c.emisor}`} />
              </div>
              <div className="cert-body">
                <h3>{c.titulo}</h3>
                <p>{c.emisor} · {c.fecha}</p>
                {c.credencialUrl && c.credencialUrl !== '#' && (
                  <a href={c.credencialUrl} target="_blank" rel="noopener noreferrer">
                    Ver credencial →
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>

        {/* Certificados en PDF de DataCamp */}
        {pdfs.length > 0 && (
          <>
            <h3 className="cert-subtitulo">DataCamp</h3>
            <div className="cert-pdf-grid">
              {pdfs.map((c) => (
                <a
                  key={c.titulo}
                  className="cert-pdf-card"
                  href={c.credencialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="cert-pdf-icon"><IconPDF /></span>
                  <span className="cert-pdf-info">
                    <strong>{c.titulo}</strong>
                    <span>{c.emisor} · {c.fecha}</span>
                  </span>
                  <span className="cert-pdf-open">↗</span>
                </a>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  )
}
