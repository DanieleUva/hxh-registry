import { Link } from 'react-router-dom'
import Avatar from './Avatar'
import { NenBadge, StatoBadge } from './Badges'
import './CharacterCard.css'

function CharacterCard({ personaggio }) {
  return (
    <Link
      to={`/registro/${personaggio.id}`}
      className="card"
      style={{ '--nen': `var(--nen-${personaggio.nen})` }}
    >
      <p className="card__number">Licenza N° {personaggio.numero}</p>

      <div className="card__top">
        <Avatar id={personaggio.id} nome={personaggio.nome} dimensione={84} />
        <div>
          <h2 className="card__name">{personaggio.nome}</h2>
          <p className="card__role">{personaggio.ruolo}</p>
        </div>
      </div>

      <div className="card__badges">
        <NenBadge nen={personaggio.nen} />
        <StatoBadge stato={personaggio.stato} />
      </div>

      <p className="card__excerpt">{personaggio.storia}</p>

      <p className="card__hatsu">
        Hatsu · <strong>{personaggio.poteri[0]?.nome ?? 'Non catalogato'}</strong>
      </p>

      <ul className="tags">
        {personaggio.affiliazioni.map((a) => (
          <li key={a} className="tag">
            {a}
          </li>
        ))}
      </ul>

      <span className="card__cta">Apri scheda →</span>
    </Link>
  )
}

export default CharacterCard