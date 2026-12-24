import { perfil, redes } from '../data.js'

export default function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="redes">
          {redes.map((r) => (
            <a key={r.nombre} href={r.url} target="_blank" rel="noopener noreferrer">
              {r.nombre}
            </a>
          ))}
        </div>
        <p>© {new Date().getFullYear()} {perfil.nombre}. Todos los derechos reservados.</p>
      </div>
    </footer>
  )
}
