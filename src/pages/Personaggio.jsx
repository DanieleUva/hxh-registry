import { Link, useParams } from 'react-router-dom'
import Avatar from '../components/Avatar'
import { NenBadge, StatoBadge } from '../components/Badges'
import NenHexagon from '../components/NenHexagon'
import LuoghiCollegati from '../components/LuoghiCollegati'
import NotFound from './NotFound'
import { personaggi } from '../data/personaggi'
import { categorieNen, getNen } from '../data/nen'
import './Personaggio.css'

function Personaggio() {
  const { id } = useParams()
  const indice = personaggi.findIndex((p) => p.id === id)

  // Indirizzo inventato: mostra la pagina 404
  if (indice === -1) return <NotFound />

  const p = personaggi[indice]
  const nen = getNen(p.nen)

  // Precedente e successivo, con ritorno all'inizio/fine della lista
  const precedente = personaggi[(indice - 1 + personaggi.length) % personaggi.length]
  const successivo = personaggi[(indice + 1) % personaggi.length]

  // Altri personaggi con almeno un'affiliazione in comune (massimo 4)
  const stessoGruppo = personaggi
    .filter(
      (altro) =>
        altro.id !== p.id && altro.affiliazioni.some((a) => p.affiliazioni.includes(a))
    )
    .slice(0, 4)

  return (
    <div className="container scheda" style={{ '--nen': `var(--nen-${p.nen})` }}>
      <Link to="/registro" className="scheda__back">
        ← Torna al registro
      </Link>

      <header className="scheda__head">
        <Avatar id={p.id} nome={p.nome} dimensione={130} />
        <div>
          <p className="eyebrow">Licenza N° {p.numero}</p>
          <h1 className="scheda__name">{p.nome}</h1>
          <p className="scheda__role">{p.ruolo}</p>
          <div className="scheda__badges">
            <NenBadge nen={p.nen} />
            <StatoBadge stato={p.stato} />
          </div>
        </div>
      </header>

      <div className="scheda__layout">
        <div className="scheda__main">
          <section className="blocco">
            <h2 className="blocco__title">Aspetto</h2>
            <p>{p.aspetto}</p>
          </section>

          <section className="blocco">
            <h2 className="blocco__title">Storia</h2>
            <p>{p.storia}</p>
          </section>

          {p.poteri.length > 0 && (
            <section className="blocco">
              <h2 className="blocco__title">Hatsu</h2>
              <ul className="poteri">
                {p.poteri.map((potere) => (
                  <li key={potere.nome} className="potere">
                    <h3 className="potere__name">{potere.nome}</h3>
                    <p className="potere__text">{potere.descrizione}</p>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section className="blocco">
            <h2 className="blocco__title">Affiliazioni</h2>
            <ul className="tags">
              {p.affiliazioni.map((a) => (
                <li key={a} className="tag">
                  {a}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="scheda__side">
          <section className="pannello">
            <h2 className="pannello__title">Categoria Nen</h2>
            <div className="scheda__hex">
              <NenHexagon evidenzia={p.nen} />
            </div>
            <ul className="legenda">
              {categorieNen.map((c) => (
                <li
                  key={c.id}
                  className={`legenda__item ${c.id === p.nen ? 'is-active' : ''}`}
                  style={{ '--c': `var(--nen-${c.id})` }}
                >
                  <span className="legenda__dot" />
                  {c.label}
                </li>
              ))}
            </ul>
            <p className="pannello__text">{nen.descrizione}</p>
          </section>

          {stessoGruppo.length > 0 && (
            <section className="pannello">
              <h2 className="pannello__title">Stessa affiliazione</h2>
              <ul className="correlati">
                {stessoGruppo.map((altro) => (
                  <li key={altro.id}>
                    <Link
                      to={`/registro/${altro.id}`}
                      className="correlato"
                      style={{ '--nen': `var(--nen-${altro.nen})` }}
                    >
                      <span className="correlato__name">{altro.nome}</span>
                      <span className="correlato__role">{altro.ruolo}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
                    )}

          <LuoghiCollegati idPersonaggio={p.id} />
        </aside>
      </div>

      <nav className="scheda__pager" aria-label="Altre schede">
        <Link to={`/registro/${precedente.id}`} className="pager">
          <span className="pager__label">← Precedente</span>
          <span className="pager__name">{precedente.nome}</span>
        </Link>
        <Link to={`/registro/${successivo.id}`} className="pager pager--next">
          <span className="pager__label">Successivo →</span>
          <span className="pager__name">{successivo.nome}</span>
        </Link>
      </nav>
    </div>
  )
}

export default Personaggio