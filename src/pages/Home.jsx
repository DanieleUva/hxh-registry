import { Link } from 'react-router-dom'
import NenHexagon from '../components/NenHexagon'
import './Home.css'

const sezioni = [
  {
    numero: '01',
    to: '/registro',
    titolo: 'Registro Hunter',
    testo:
      'Tutti i personaggi con storia, aspetto, Nen e affiliazioni. Cerca e filtra per categoria, stato e fazione.',
  },
  {
    numero: '02',
    to: '/laboratorio',
    titolo: 'Laboratorio Hatsu',
    testo:
      "Scegli la tua categoria di Nen, scopri le affinità sull'esagono e metti alla prova Voti e Limitazioni.",
  },
  {
    numero: '03',
    to: '/mappa',
    titolo: 'Mappa del mondo',
    testo:
      'Esplora luoghi ed eventi su una mappa cliccabile e scopri chi li ha attraversati.',
  },
]

function Home() {
  return (
    <>
      <section className="hero container">
        <div className="hero__text">
          <p className="eyebrow">Associazione Hunter · Archivio riservato</p>
          <h1 className="hero__title">Il database segreto degli Hunter</h1>
          <p className="hero__lead">
            Schede dei personaggi, poteri Nen e una mappa del mondo, raccolti in un
            unico archivio riservato ai possessori di licenza.
          </p>
          <div className="hero__actions">
            <Link to="/registro" className="btn btn--solid">
              Entra nel registro
            </Link>
            <Link to="/laboratorio" className="btn">
              Prova il Laboratorio
            </Link>
          </div>
        </div>

        <div className="hero__visual">
          <NenHexagon />
        </div>
      </section>

      <section className="container sections">
        {sezioni.map((s) => (
          <Link key={s.to} to={s.to} className="section-card">
            <span className="section-card__num">{s.numero}</span>
            <h2 className="section-card__title">{s.titolo}</h2>
            <p className="section-card__text">{s.testo}</p>
            <span className="section-card__cta">Apri →</span>
          </Link>
        ))}
      </section>
    </>
  )
}

export default Home