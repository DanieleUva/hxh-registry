import './WorldMap.css'

const RAGGIO = 15

// Vertici di un esagono centrato in (0, 0)
function esagono(r) {
  return Array.from({ length: 6 }, (_, i) => {
    const angolo = ((-90 + i * 60) * Math.PI) / 180
    return `${(r * Math.cos(angolo)).toFixed(1)},${(r * Math.sin(angolo)).toFixed(1)}`
  }).join(' ')
}

// Dove scrivere il nome rispetto al segnaposto
const ETICHETTE = {
  right: { x: 24, y: 4, anchor: 'start' },
  left: { x: -24, y: 4, anchor: 'end' },
  top: { x: 0, y: -26, anchor: 'middle' },
  bottom: { x: 0, y: 36, anchor: 'middle' },
}

// Terre emerse: poligoni a punti, per un aspetto a "faccette"
const TERRE = {
  continente:
    '130,200 190,140 280,110 380,95 480,110 560,90 650,120 720,180 740,250 700,320 640,350 600,420 520,440 450,400 380,420 300,390 240,330 170,300 120,250',
  balena: '800,340 850,320 890,350 880,395 830,410 795,385',
  greed: '130,490 185,465 240,490 245,540 190,565 135,540',
  oscuro: '400,545 480,510 580,520 700,505 820,525 910,565 890,615 430,615',
}

function WorldMap({ luoghi, selezionato, onSeleziona }) {
  return (
    <svg
      className="worldmap"
      viewBox="0 0 1000 640"
      role="group"
      aria-label="Mappa stilizzata del mondo di Hunter x Hunter"
    >
      <defs>
        <pattern
          id="map-hatch"
          width="10"
          height="10"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <line x1="0" y1="0" x2="0" y2="10" className="worldmap__hatch" />
        </pattern>
      </defs>

      <rect className="worldmap__sea" x="0" y="0" width="1000" height="640" />

      <g className="worldmap__grid">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
          <line key={`v${i}`} x1={i * 100} y1="0" x2={i * 100} y2="640" />
        ))}
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <line key={`h${i}`} x1="0" y1={i * 100} x2="1000" y2={i * 100} />
        ))}
      </g>

      <polygon className="worldmap__land" points={TERRE.continente} />
      <polygon className="worldmap__land" points={TERRE.balena} />
      <polygon className="worldmap__land" points={TERRE.greed} />
      <polygon className="worldmap__dark" points={TERRE.oscuro} fill="url(#map-hatch)" />

      <text className="worldmap__region" x="400" y="375" textAnchor="middle">
        Mondo conosciuto
      </text>

      {/* Bussola */}
      <g className="worldmap__compass" transform="translate(930 82)">
        <circle r="30" />
        <polygon points="0,-34 6,-6 34,0 6,6 0,34 -6,6 -34,0 -6,-6" />
        <text y="-42" textAnchor="middle">
          N
        </text>
      </g>

      {/* Segnaposto */}
      {luoghi.map((l) => {
        const attivo = selezionato === l.id
        const etichetta = ETICHETTE[l.lato ?? 'right']

        function tasto(evento) {
          if (evento.key === 'Enter' || evento.key === ' ') {
            evento.preventDefault()
            onSeleziona(l.id)
          }
        }

        return (
          <g
            key={l.id}
            transform={`translate(${l.x} ${l.y})`}
            className={`map-pin ${attivo ? 'is-selected' : ''}`}
            role="button"
            tabIndex={0}
            aria-pressed={attivo}
            aria-label={`${l.nome}, ${l.tipo}`}
            onClick={() => onSeleziona(l.id)}
            onKeyDown={tasto}
          >
            <circle className="map-pin__hit" r="30" />
            {attivo && <circle className="map-pin__pulse" r={RAGGIO} />}
            <g className="map-pin__shape">
              <polygon className="map-pin__hex" points={esagono(RAGGIO)} />
              <circle className="map-pin__core" r="4" />
            </g>
            <text
              className="map-pin__label"
              x={etichetta.x}
              y={etichetta.y}
              textAnchor={etichetta.anchor}
            >
              {l.etichetta}
            </text>
          </g>
        )
      })}
    </svg>
  )
}

export default WorldMap