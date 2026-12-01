import { getNen } from '../data/nen'
import './NenHexagon.css'

const CENTRO = 200
const RAGGIO = 150
const RAGGIO_ETICHETTE = 185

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

// Contorno dell'area: ogni vertice si avvicina al centro in base alla percentuale
function percorso(valori) {
  const comandi = NEN.map((nen, i) => {
    const [x, y] = punto(i, (RAGGIO * (valori[nen] ?? 0)) / 100)
    return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`
  })
  return `${comandi.join(' ')} Z`
}

function NenHexagon({ evidenzia = null, valori = null, etichette = false }) {
  const descrizione = evidenzia
    ? `Esagono del Nen, categoria evidenziata: ${getNen(evidenzia).label}`
    : 'Esagono delle sei categorie di Nen'

  const area = valori ? percorso(valori) : null

  return (
    <svg
      className={`nen-hex ${evidenzia ? 'nen-hex--focus' : ''}`}
      viewBox={etichette ? '-70 -35 580 470' : '0 0 400 400'}
      role="img"
      aria-label={descrizione}
    >
      {[RAGGIO, 100, 50].map((r) => (
        <polygon key={r} points={poligono(r)} className="nen-hex__ring" />
      ))}

      {area && (
        <path className="nen-hex__area" d={area} style={{ d: `path("${area}")` }} />
      )}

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

      {valori &&
        NEN.map((nen, i) => {
          const [x, y] = punto(i, (RAGGIO * valori[nen]) / 100)
          return (
            <circle
              key={`valore-${nen}`}
              r="5"
              className="nen-hex__value"
              style={{ transform: `translate(${x}px, ${y}px)` }}
            />
          )
        })}

      {etichette &&
        NEN.map((nen, i) => {
          const [x, y] = punto(i, RAGGIO_ETICHETTE)
          const ancora = i === 0 || i === 3 ? 'middle' : i < 3 ? 'start' : 'end'
          const spostamento = i === 0 ? -22 : i === 3 ? 20 : 0

          return (
            <g
              key={`etichetta-${nen}`}
              textAnchor={ancora}
              className={`nen-hex__label ${evidenzia === nen ? 'is-active' : ''}`}
            >
              <text className="nen-hex__label-name" x={x} y={y + spostamento - 2}>
                {getNen(nen).label}
              </text>
              {valori && (
                <text className="nen-hex__label-pct" x={x} y={y + spostamento + 18}>
                  {valori[nen]}%
                </text>
              )}
            </g>
          )
        })}
    </svg>
  )
}

export default NenHexagon