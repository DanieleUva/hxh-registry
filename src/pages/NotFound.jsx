import { Link } from 'react-router-dom'
import PageIntro from '../components/PageIntro'

function NotFound() {
  return (
    <>
      <PageIntro eyebrow="Errore 404" title="Area non autorizzata">
        La pagina che cerchi non esiste negli archivi dell'Associazione.
      </PageIntro>
      <div className="container" style={{ paddingBottom: '4rem' }}>
        <Link to="/" className="btn">
          Torna alla home
        </Link>
      </div>
    </>
  )
}

export default NotFound