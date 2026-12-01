import { useState } from 'react'
import { Link } from 'react-router-dom'
import PageIntro from '../components/PageIntro'
import NenHexagon from '../components/NenHexagon'
import Avatar from '../components/Avatar'
import { categorieNen, getNen } from '../data/nen'
import { personaggi } from '../data/personaggi'
import {
  tabellaEfficienza,
  limitazioni,
  penalita,
  calcola,
  giudizio,
  POTENZA_MASSIMA,
} from '../data/hatsu'
import './Laboratorio.css'

function Passo({ numero, titolo, children }) {
  return (
    <section className="passo">
      <header className="passo__head">
        <span className="passo__num">{numero}</span>
        <h2 className="passo__title">{titolo}</h2>
      </header>
      {children}
    </section>
  )
}

function Meter({ etichetta, valore, max, testo, colore }) {
  const percentuale = Math.min(100, (valore / max) * 100)

  return (
    <div className="meter">
      <div className="meter__top">
        <span>{etichetta}</span>
        <strong>{testo}</strong>
      </div>
      <div
        className="meter__track"
        role="progressbar"
        aria-label={etichetta}
        aria-valuenow={valore}
        aria-valuemin={0}
        aria-valuemax={max}
      >
        <div
          className="meter__bar"
          style={{ width: `${percentuale}%`, background: colore }}
        />
      </div>
    </div>
  )
}

function Laboratorio() {
  const [nen, setNen] = useState(null)
  const [abilita, setAbilita] = useState(null) // null = stessa categoria del Nen
  const [nome, setNome] = useState('')
  const [limiti, setLimiti] = useState([])
  const [idPenalita, setIdPenalita] = useState('nessuna')

  const categoriaAbilita = abilita ?? nen

  function scegliNen(id) {
    setNen(id)
    setAbilita(null)
  }

  function cambiaLimite(id) {
    setLimiti((attuali) =>
      attuali.includes(id) ? attuali.filter((x) => x !== id) : [...attuali, id]
    )
  }

  function azzera() {
    setNen(null)
    setAbilita(null)
    setNome('')
    setLimiti([])
    setIdPenalita('nessuna')
  }

  const efficienze = nen ? tabellaEfficienza(nen) : null
  const risultato = nen
    ? calcola({ nen, abilita: categoriaAbilita, limiti, idPenalita })
    : null
  const stessiNen = nen ? personaggi.filter((p) => p.nen === nen) : []

  return (
    <>
      <PageIntro eyebrow="Sezione 02" title="Laboratorio Hatsu">
        Scegli la tua categoria di Nen, crea il tuo potere e metti alla prova Voti e
        Limitazioni: più rinunce accetti, più diventi forte, ma più rischi.
      </PageIntro>

      <div className="container lab">
        <div className="lab__layout">
          <div className="lab__steps">
            <Passo numero="01" titolo="Scopri la tua categoria di Nen">
              <p className="passo__text">
                Nella serie la categoria si scopre con la divinazione dell'acqua. Qui la
                scegli tu.
              </p>
              <div className="nen-grid">
                {categorieNen.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    className={`nen-card ${nen === c.id ? 'is-active' : ''}`}
                    style={{ '--c': `var(--nen-${c.id})` }}
                    aria-pressed={nen === c.id}
                    onClick={() => scegliNen(c.id)}
                  >
                    <span className="nen-card__name">
                      <span className="nen-card__dot" />
                      {c.label}
                    </span>
                    <span className="nen-card__text">{c.descrizione}</span>
                  </button>
                ))}
              </div>
            </Passo>

            {nen && (
              <Passo numero="02" titolo="Che potere vuoi creare?">
                <p className="passo__text">
                  Puoi creare un potere di qualsiasi categoria, ma più è lontana dalla tua
                  meno sei efficiente. Le percentuali seguono l'esagono del Nen.
                </p>
                <div className="eff-grid">
                  {categorieNen.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      className={`eff ${categoriaAbilita === c.id ? 'is-active' : ''}`}
                      style={{ '--c': `var(--nen-${c.id})` }}
                      aria-pressed={categoriaAbilita === c.id}
                      onClick={() => setAbilita(c.id)}
                    >
                      {c.label}
                      <span className="eff__pct">{efficienze[c.id]}%</span>
                    </button>
                  ))}
                </div>
                <label className="campo">
                  <span className="campo__label">Nome del tuo Hatsu (facoltativo)</span>
                  <input
                    className="campo__input"
                    type="text"
                    maxLength={32}
                    placeholder="Es. Lama d'Aura"
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                  />
                </label>
              </Passo>
            )}

            {nen && (
              <Passo numero="03" titolo="Voti e Limitazioni">
                <p className="passo__text">
                  Nella serie, chi impone restrizioni al proprio potere lo rende più forte,
                  ma se rompe il voto ne paga il prezzo. I numeri qui sono regole del nostro
                  gioco, non dati ufficiali.
                </p>

                <h3 className="sotto">Limitazioni</h3>
                <ul className="limiti">
                  {limitazioni.map((l) => {
                    const attiva = limiti.includes(l.id)
                    return (
                      <li key={l.id}>
                        <label className={`limite ${attiva ? 'is-active' : ''}`}>
                          <input
                            type="checkbox"
                            checked={attiva}
                            onChange={() => cambiaLimite(l.id)}
                          />
                          <span className="limite__body">
                            <span className="limite__name">{l.label}</span>
                            <span className="limite__text">{l.descrizione}</span>
                          </span>
                          <span className="limite__bonus">+{l.bonus}%</span>
                        </label>
                      </li>
                    )
                  })}
                </ul>

                <h3 className="sotto">Penalità se violi il voto</h3>
                <div className="penalita" role="radiogroup" aria-label="Penalità">
                  {penalita.map((p) => (
                    <label
                      key={p.id}
                      className={`pen ${idPenalita === p.id ? 'is-active' : ''}`}
                    >
                      <input
                        type="radio"
                        name="penalita"
                        value={p.id}
                        checked={idPenalita === p.id}
                        onChange={() => setIdPenalita(p.id)}
                      />
                      <span className="pen__name">{p.label}</span>
                      <span className="pen__text">{p.descrizione}</span>
                      <span className="pen__mult">Bonus ×{p.moltiplicatore}</span>
                    </label>
                  ))}
                </div>
              </Passo>
            )}
          </div>

          <aside className="lab__side">
            <div
              className="risultato"
              style={nen ? { '--nen': `var(--nen-${nen})` } : undefined}
            >
              <p className="eyebrow">Scheda Hatsu</p>
              <h2 className="risultato__name">{nome.trim() || 'Il tuo Hatsu'}</h2>
              <p className="risultato__sub">
                {nen
                  ? `Nen di ${getNen(nen).label}, potere di ${getNen(categoriaAbilita).label}`
                  : 'Scegli una categoria per cominciare.'}
              </p>

              <div className="risultato__hex">
                <NenHexagon evidenzia={categoriaAbilita} valori={efficienze} etichette />
              </div>

              {risultato && (
                <>
                  <dl className="stats">
                    <div className="stat">
                      <dt>Efficienza base</dt>
                      <dd>{risultato.base}%</dd>
                    </div>
                    <div className="stat">
                      <dt>Bonus dei voti</dt>
                      <dd>+{risultato.bonus}%</dd>
                    </div>
                  </dl>

                  <Meter
                    etichetta="Potenza"
                    valore={risultato.potenza}
                    max={POTENZA_MASSIMA}
                    testo={`${risultato.potenza} / ${POTENZA_MASSIMA}`}
                    colore="linear-gradient(90deg, var(--gold-dim), var(--gold-bright))"
                  />
                  <Meter
                    etichetta="Rischio di violare il voto"
                    valore={risultato.rischio}
                    max={100}
                    testo={`${risultato.rischio}%`}
                    colore={`hsl(${Math.round(120 - risultato.rischio * 1.2)} 65% 50%)`}
                  />

                  {risultato.numeroLimiti > 0 && (
                    <p className="risultato__penalty">
                      Se violi il voto: <strong>{risultato.conseguenza}</strong>
                    </p>
                  )}

                  <p className="risultato__verdict">
                    {giudizio({
                      numeroLimiti: risultato.numeroLimiti,
                      rischio: risultato.rischio,
                      idPenalita,
                    })}
                  </p>

                  <button type="button" className="link-btn" onClick={azzera}>
                    Ricomincia da capo
                  </button>
                </>
              )}
            </div>
          </aside>
        </div>

        {stessiNen.length > 0 && (
          <section className="stessi">
            <h2 className="stessi__title">Personaggi di {getNen(nen).label}</h2>
            <ul className="stessi__list">
              {stessiNen.map((p) => (
                <li key={p.id}>
                  <Link
                    to={`/registro/${p.id}`}
                    className="stesso"
                    style={{ '--nen': `var(--nen-${p.nen})` }}
                  >
                    <Avatar id={p.id} nome={p.nome} dimensione={44} />
                    <span>{p.nome}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </>
  )
}

export default Laboratorio