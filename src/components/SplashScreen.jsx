import { useEffect, useState } from 'react'
import { perfil } from '../data.js'

export default function SplashScreen({ onDone }) {
  const [saliendo, setSaliendo] = useState(false)

  useEffect(() => {
    // Empieza a salir a los 1.6s, llama a onDone cuando termina la animación (300ms)
    const t1 = setTimeout(() => setSaliendo(true), 1600)
    const t2 = setTimeout(() => onDone(), 1900)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [onDone])

  const iniciales = perfil.nombre
    .split(' ')
    .slice(0, 2)
    .map((n) => n[0])
    .join('')

  return (
    <div className={`splash${saliendo ? ' splash--out' : ''}`}>
      <div className="splash-inner">
        <div className="splash-logo">{iniciales}</div>
        <div className="splash-bar">
          <div className="splash-progress" />
        </div>
      </div>
    </div>
  )
}
