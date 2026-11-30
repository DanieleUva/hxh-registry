import { getNen } from '../data/nen'
import './NenHexagon.css'

const CENTRO = 200
const RAGGIO = 150

// Ordine dei vertici, dall'alto in senso orario
const NEN = [
  'potenziamento',
  'trasformazione',
  'materializzazione',
  'specializzazione',
  'manipolazione',
  'emissione',
]

function punto(i, raggio) {
  const angolo = ((-90 + i * 60) * Math.PI) / 180
  return [CENTRO + raggio * Math.cos(angolo), CENTRO + raggio * Math.sin(angolo)]
}

function poligono(raggio) {
  return NEN.map((_, i) =>
    punto(i, raggio)
      .map((n) => n.toFixed(1))
      .join(',')
  ).join(' ')
}

function NenHexagon({ evidenzia = null }) {
  const descrizione = evidenzia
    ? `Esagono del Nen, categoria evidenziata: ${getNen(evidenzia).label}`
    : 'Esagono delle sei categorie di Nen'

  return (
    <svg
      className={`nen-hex ${evidenzia ? 'nen-hex--focus' : ''}`}
      viewBox="0 0 400 400"
      role="img"
      aria-label={descrizione}
    >
      {[RAGGIO, 100, 50].map((r) => (
        <polygon key={r} points={poligono(r)} className="nen-hex__ring" />
      ))}

      {NEN.map((nen, i) => {
        const [x, y] = punto(i, RAGGIO)
        const attivo = evidenzia === nen
        const colore = `var(--nen-${nen})`

        return (
          <g key={nen}>
            <line
              x1={CENTRO}
              y1={CENTRO}
              x2={x}
              y2={y}
              className={`nen-hex__spoke ${attivo ? 'is-active' : ''}`}
            />
            <circle
              cx={x}
              cy={y}
              r="11"
              className={`nen-hex__dot ${attivo ? 'is-active' : ''}`}
              style={{ fill: colore, color: colore, animationDelay: `${i * 0.4}s` }}
            />
          </g>
        )
      })}
    </svg>
  )
}

export default NenHexagon