import { Link } from 'react-router-dom'
import { luoghiDi } from '../data/luoghi'

function LuoghiCollegati({ idPersonaggio }) {
  const luoghi = luoghiDi(idPersonaggio)

  if (luoghi.length === 0) return null

  return (
    <section className="pannello">
      <h2 className="pannello__title">Luoghi</h2>
      <ul className="correlati">
        {luoghi.map((l) => (
          <li key={l.id}>
            <Link to={`/mappa?luogo=${l.id}`} className="correlato">
              <span className="correlato__name">{l.nome}</span>
              <span className="correlato__role">{l.tipo}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default LuoghiCollegati