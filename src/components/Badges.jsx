import { getNen } from '../data/nen'
import { STATI } from '../data/personaggi'
import './Badges.css'

export function NenBadge({ nen }) {
  const categoria = getNen(nen)

  return (
    <span className="badge badge--nen">
      <span className="badge__dot" />
      {categoria.label}
    </span>
  )
}

export function StatoBadge({ stato }) {
  return (
    <span className={`badge badge--${stato}`}>
      <span className="badge__dot" />
      {STATI[stato]}
    </span>
  )
}