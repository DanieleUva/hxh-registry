import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Registro from './pages/Registro'
import Personaggio from './pages/Personaggio'
import Laboratorio from './pages/Laboratorio'
import Mappa from './pages/Mappa'
import NotFound from './pages/NotFound'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/registro" element={<Registro />} />
          <Route path="/registro/:id" element={<Personaggio />} />
          <Route path="/laboratorio" element={<Laboratorio />} />
          <Route path="/mappa" element={<Mappa />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App