import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Header from './Header'
import './Layout.css'

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <p>
          Progetto di un fan, non ufficiale e senza scopo di lucro. Hunter x Hunter
          è un'opera di Yoshihiro Togashi.
        </p>
      </div>
    </footer>
  )
}

function Layout() {
  const { pathname } = useLocation()

  // Quando cambi pagina, torna in cima
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="layout">
      <Header />
      <main className="layout__main">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default Layout