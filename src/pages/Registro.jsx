import { useState } from 'react'
import PageIntro from '../components/PageIntro'
import CharacterCard from '../components/CharacterCard'
import { personaggi, affiliazioni, STATI } from '../data/personaggi'
import { categorieNen, nenNessuna } from '../data/nen'
import './Registro.css'

// Ignora maiuscole e accenti, così "Zoldyck" e "zoldyck" sono la stessa cosa
function normalizza(testo) {
  return testo
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
}

const opzioniNen = [{ id: 'tutti', label: 'Tutti' }, ...categorieNen, nenNessuna]

function Registro() {
  const [ricerca, setRicerca] = useState('')
  const [nen, setNen] = useState('tutti')
  const [stato, setStato] = useState('tutti')
  const [affiliazione, setAffiliazione] = useState('tutte')

  const query = normalizza(ricerca.trim())

  const risultati = personaggi.filter((p) => {
    if (nen !== 'tutti' && p.nen !== nen) return false
    if (stato !== 'tutti' && p.stato !== stato) return false
    if (affiliazione !== 'tutte' && !p.affiliazioni.includes(affiliazione)) return false
    if (query && !normalizza(`${p.nome} ${p.ruolo}`).includes(query)) return false
    return true
  })

  const filtriAttivi =
    ricerca !== '' || nen !== 'tutti' || stato !== 'tutti' || affiliazione !== 'tutte'

  function azzera() {
    setRicerca('')
    setNen('tutti')
    setStato('tutti')
    setAffiliazione('tutte')
  }

  return (
    <>
      <PageIntro eyebrow="Sezione 01" title="Registro Hunter">
        Le schede dei possessori di licenza. Cerca per nome oppure filtra per categoria di
        Nen, stato e affiliazione.
      </PageIntro>

      <section className="container registro">
        <div className="toolbar">
          <div className="toolbar__row">
            <input
              type="search"
              className="input"
              placeholder="Cerca un personaggio..."
              aria-label="Cerca un personaggio"
              value={ricerca}
              onChange={(e) => setRicerca(e.target.value)}
            />
            <select
              className="select"
              aria-label="Filtra per stato"
              value={stato}
              onChange={(e) => setStato(e.target.value)}
            >
              <option value="tutti">Tutti gli stati</option>
              {Object.entries(STATI).map(([id, label]) => (
                <option key={id} value={id}>
                  {label}
                </option>
              ))}
            </select>
            <select
              className="select"
              aria-label="Filtra per affiliazione"
              value={affiliazione}
              onChange={(e) => setAffiliazione(e.target.value)}
            >
              <option value="tutte">Tutte le affiliazioni</option>
              {affiliazioni.map((a) => (
                <option key={a} value={a}>
                  {a}
                </option>
              ))}
            </select>
          </div>

          <div className="chips" role="group" aria-label="Filtra per categoria di Nen">
            {opzioniNen.map((c) => (
              <button
                key={c.id}
                type="button"
                className={`chip ${nen === c.id ? 'chip--active' : ''}`}
                style={{
                  '--chip-color': c.id === 'tutti' ? 'var(--gold)' : `var(--nen-${c.id})`,
                }}
                aria-pressed={nen === c.id}
                onClick={() => setNen(c.id)}
              >
                {c.id !== 'tutti' && <span className="chip__dot" />}
                {c.label}
              </button>
            ))}
          </div>
        </div>

        <div className="results-bar">
          <p className="results-bar__count">
            {risultati.length} {risultati.length === 1 ? 'personaggio' : 'personaggi'}
          </p>
          {filtriAttivi && (
            <button type="button" className="link-btn" onClick={azzera}>
              Azzera filtri
            </button>
          )}
        </div>

        {risultati.length > 0 ? (
          <div className="grid">
            {risultati.map((p) => (
              <CharacterCard key={p.id} personaggio={p} />
            ))}
          </div>
        ) : (
          <div className="empty">
            <p>Nessuna licenza corrisponde a questi filtri.</p>
            <button type="button" className="btn" onClick={azzera}>
              Azzera filtri
            </button>
          </div>
        )}
      </section>
    </>
  )
}

export default Registro