import { useRef } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import PageIntro from '../components/PageIntro'
import WorldMap from '../components/WorldMap'
import Avatar from '../components/Avatar'
import { luoghi, getLuogo } from '../data/luoghi'
import { personaggi } from '../data/personaggi'
import './Mappa.css'

function Mappa() {
  const [params, setParams] = useSearchParams()
  const pannello = useRef(null)

  // Il luogo selezionato si legge dall'indirizzo: /mappa?luogo=yorknew-city
  const luogo = getLuogo(params.get('luogo'))

  const presenti = luogo
    ? luogo.personaggi.map((id) => personaggi.find((p) => p.id === id)).filter(Boolean)
    : []

  function seleziona(id) {
    // Cliccando di nuovo lo stesso luogo, lo si deseleziona
    if (id === luogo?.id) {
      setParams({}, { replace: true })
      return
    }

    setParams({ luogo: id }, { replace: true })

    // Su schermi stretti il pannello sta sotto la mappa: scorri fino a lui
    if (window.matchMedia('(max-width: 960px)').matches) {
      requestAnimationFrame(() => {
        pannello.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      })
    }
  }

  return (
    <>
      <PageIntro eyebrow="Sezione 03" title="Mappa del mondo">
        Una mappa stilizzata e non in scala: le posizioni sono approssimative. Clicca un
        luogo per scoprire cosa è successo e chi lo ha attraversato.
      </PageIntro>

      <section className="container mappa">
        <div className="mappa__layout">
          <div>
            <div className="mappa__frame">
              <WorldMap
                luoghi={luoghi}
                selezionato={luogo?.id ?? null}
                onSeleziona={seleziona}
              />
            </div>

            <div className="mappa__chips" role="group" aria-label="Elenco dei luoghi">
              {luoghi.map((l) => (
                <button
                  key={l.id}
                  type="button"
                  className={`mappa-chip ${luogo?.id === l.id ? 'is-active' : ''}`}
                  aria-pressed={luogo?.id === l.id}
                  onClick={() => seleziona(l.id)}
                >
                  {l.etichetta}
                </button>
              ))}
            </div>
          </div>

          <aside className="luogo" ref={pannello} aria-live="polite">
            {luogo ? (
              <>
                <button
                  type="button"
                  className="luogo__close"
                  onClick={() => seleziona(luogo.id)}
                >
                  Chiudi ✕
                </button>

                <p className="eyebrow">{luogo.tipo}</p>
                <h2 className="luogo__name">{luogo.nome}</h2>
                <p className="luogo__text">{luogo.descrizione}</p>

                <h3 className="luogo__sub">Eventi</h3>
                {luogo.eventi.length > 0 ? (
                  <ol className="eventi">
                    {luogo.eventi.map((e) => (
                      <li key={e.titolo} className="evento">
                        <h4 className="evento__title">{e.titolo}</h4>
                        <p className="evento__text">{e.testo}</p>
                      </li>
                    ))}
                  </ol>
                ) : (
                  <p className="luogo__vuoto">Nessun evento catalogato per ora.</p>
                )}

                <h3 className="luogo__sub">Personaggi collegati</h3>
                {presenti.length > 0 ? (
                  <ul className="presenti">
                    {presenti.map((p) => (
                      <li key={p.id}>
                        <Link
                          to={`/registro/${p.id}`}
                          className="presente"
                          style={{ '--nen': `var(--nen-${p.nen})` }}
                        >
                          <Avatar id={p.id} nome={p.nome} dimensione={40} />
                          <span className="presente__text">
                            <span className="presente__name">{p.nome}</span>
                            <span className="presente__role">{p.ruolo}</span>
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="luogo__vuoto">Nessun personaggio collegato per ora.</p>
                )}
              </>
            ) : (
              <>
                <p className="eyebrow">Nessun luogo selezionato</p>
                <h2 className="luogo__name">Esplora il mondo</h2>
                <p className="luogo__text">
                  Clicca un segnaposto sulla mappa, oppure scegli un luogo dall'elenco, per
                  vedere gli eventi e i personaggi collegati.
                </p>
                <p className="luogo__count">{luoghi.length} luoghi catalogati</p>
              </>
            )}
          </aside>
        </div>
      </section>
    </>
  )
}

export default Mappa