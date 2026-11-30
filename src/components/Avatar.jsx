import './Avatar.css'

function iniziali(nome) {
  return nome
    .split(' ')
    .map((parte) => parte[0])
    .slice(0, 2)
    .join('')
}

function Avatar({ nome, dimensione = 58 }) {
  return (
    <div
      className="avatar"
      style={{ '--avatar-size': `${dimensione}px` }}
      aria-hidden="true"
    >
      <div className="avatar__inner">{iniziali(nome)}</div>
    </div>
  )
}

export default Avatar