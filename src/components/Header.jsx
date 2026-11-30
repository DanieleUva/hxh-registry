import { Link, NavLink } from 'react-router-dom'

function Logo({ size = 36 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
      <polygon
        points="50,6 89,28 89,72 50,94 11,72 11,28"
        fill="none"
        stroke="currentColor"
        strokeWidth="5"
      />
      <polygon
        points="50,28 69,39 69,61 50,72 31,61 31,39"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.5"
      />
    </svg>
  )
}

const links = [
  { to: '/', label: 'Home' },
  { to: '/registro', label: 'Registro' },
  { to: '/laboratorio', label: 'Laboratorio' },
  { to: '/mappa', label: 'Mappa' },
]

function Header() {
  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link to="/" className="brand">
          <Logo />
          <span className="brand__text">
            <span className="brand__name">Archivio Hunter</span>
            <span className="brand__sub">Accesso riservato</span>
          </span>
        </Link>

        <nav className="nav" aria-label="Navigazione principale">
          {links.map(({ to, label }) => (
            <NavLink key={to} to={to} end={to === '/'} className="nav__link">
              {label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}

export default Header