import { habilidades } from '../data.js'
import useScrollReveal from '../hooks/useScrollReveal.js'

export default function Habilidades() {
  const ref = useScrollReveal()
  return (
    <section id="habilidades">
      <div className="container reveal" ref={ref}>
        <h2 className="section-title">Habil<span>idades</span></h2>
        <div className="skills-grid">
          {habilidades.map((grupo) => (
            <SkillCard key={grupo.categoria} grupo={grupo} />
          ))}
        </div>
      </div>
    </section>
  )
}

function SkillCard({ grupo }) {
  return (
    <div className="skill-card">
      <div className="skill-card-header">
        <span className="skill-icon" aria-hidden="true">{grupo.icono}</span>
        <h3>{grupo.categoria}</h3>
      </div>
      <p className="skill-desc">{grupo.descripcion}</p>
      <ul className="skill-tags">
        {grupo.items.map((item) => (
          <li key={item}>
            <span className="skill-dot" aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}
