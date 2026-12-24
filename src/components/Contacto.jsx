import { useState } from 'react'
import { contacto } from '../data.js'
import useScrollReveal from '../hooks/useScrollReveal.js'

const ESTADO = { IDLE: 'idle', ENVIANDO: 'enviando', OK: 'ok', ERROR: 'error', LOCAL: 'local' }

export default function Contacto() {
  const ref = useScrollReveal()
  const [estado, setEstado] = useState(ESTADO.IDLE)
  const [campos, setCampos] = useState({ nombre: '', email: '', mensaje: '' })

  function onChange(e) {
    setCampos((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  async function onSubmit(e) {
    e.preventDefault()
    setEstado(ESTADO.ENVIANDO)
    const body = new URLSearchParams({ 'form-name': 'contacto', ...campos }).toString()
    // En local (localhost) Netlify Forms no existe; el formulario solo funciona en producción.
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
      setEstado(ESTADO.LOCAL)
      return
    }

    try {
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body,
      })
      if (res.ok) { setEstado(ESTADO.OK); setCampos({ nombre: '', email: '', mensaje: '' }) }
      else setEstado(ESTADO.ERROR)
    } catch { setEstado(ESTADO.ERROR) }
  }

  return (
    <section id="contacto" className="contact">
      <div className="container reveal" ref={ref}>
        <h2 className="section-title">Conta<span>cto</span></h2>
        <p>{contacto.texto}</p>

        {estado === ESTADO.OK ? (
          <div className="form-success">
            <span>✓</span>
            <p>¡Mensaje enviado! Te respondo pronto a <strong>{contacto.email}</strong>.</p>
            <button className="btn btn-outline" onClick={() => setEstado(ESTADO.IDLE)}>
              Enviar otro mensaje
            </button>
          </div>
        ) : (
          <form className="contact-form" name="contacto" method="POST" data-netlify="true" onSubmit={onSubmit}>
            <input type="hidden" name="form-name" value="contacto" />
            <div className="form-group">
              <label htmlFor="nombre">Nombre</label>
              <input id="nombre" name="nombre" type="text" placeholder="Tu nombre" required value={campos.nombre} onChange={onChange} />
            </div>
            <div className="form-group">
              <label htmlFor="email">Correo electrónico</label>
              <input id="email" name="email" type="email" placeholder="tu@correo.com" required value={campos.email} onChange={onChange} />
            </div>
            <div className="form-group">
              <label htmlFor="mensaje">Mensaje</label>
              <textarea id="mensaje" name="mensaje" rows="5" placeholder="Escribe tu mensaje aquí..." required value={campos.mensaje} onChange={onChange} />
            </div>
            {estado === ESTADO.ERROR && (
              <p className="form-error">
                Hubo un problema al enviar. Escríbeme a{' '}
                <a href={`mailto:${contacto.email}`}>{contacto.email}</a>.
              </p>
            )}
            {estado === ESTADO.LOCAL && (
              <p className="form-local">
                ⚠️ En local el formulario no envía — es normal. Funcionará cuando subas el sitio a Netlify.
              </p>
            )}
            <button className="btn btn-primary" type="submit" disabled={estado === ESTADO.ENVIANDO}>
              {estado === ESTADO.ENVIANDO ? 'Enviando...' : 'Enviar mensaje'}
            </button>
          </form>
        )}
      </div>
    </section>
  )
}
