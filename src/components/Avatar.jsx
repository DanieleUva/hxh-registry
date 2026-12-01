import { useState } from 'react'
import immagini from '../data/immagini.json'
import './Avatar.css'

// Foto tue: public/personaggi/<id>.jpg (hanno la precedenza)
const CARTELLA_FOTO = '/personaggi'
const ESTENSIONE = 'jpg'

function iniziali(nome) {
  return nome
    .split(' ')
    .map((parte) => parte[0])
    .slice(0, 2)
    .join('')
}

function Avatar({ id, nome, dimensione = 58 }) {
  // Ordine di preferenza: foto locale, poi il link salvato da AniList
  const fonti = [`${CARTELLA_FOTO}/${id}.${ESTENSIONE}`, immagini[id]].filter(Boolean)

  // Quante fonti hanno già fallito per questo personaggio
  const [tentativi, setTentativi] = useState({ id, fallite: 0 })
  const fallite = tentativi.id === id ? tentativi.fallite : 0
  const src = fonti[fallite]

  return (
    <div
      className="avatar"
      style={{ '--avatar-size': `${dimensione}px` }}
      aria-hidden="true"
    >
      <div className="avatar__inner">
        {src ? (
          <img
            key={src}
            className="avatar__img"
            src={src}
            alt=""
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setTentativi({ id, fallite: fallite + 1 })}
          />
        ) : (
          iniziali(nome)
        )}
      </div>
    </div>
  )
}

export default Avatar