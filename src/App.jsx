import React, { Suspense, lazy, useState } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Nav from './components/Nav/Nav.jsx'
import Footer from './components/Footer/Footer.jsx'
import Landing from './Landing.jsx'
import './styles/app.css'

// O guia é carregado sob demanda para não pesar a página de apresentação.
const GuiaApp = lazy(() => import('./guia/GuiaApp.jsx'))

export default function App() {
  const [activeSection, setActiveSection] = useState('home')
  const { pathname } = useLocation()
  const emGuia = pathname.startsWith('/guia')

  return (
    <div className="app">
      <Nav activeSection={emGuia ? 'guia' : activeSection} />
      <Routes>
        <Route path="/" element={<Landing onSection={setActiveSection} />} />
        <Route
          path="/guia/*"
          element={
            <Suspense fallback={<main className="guia-carregando">Carregando o guia…</main>}>
              <GuiaApp />
            </Suspense>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
    </div>
  )
}
