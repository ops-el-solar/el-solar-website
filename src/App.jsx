import { useState } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import ScrollToTop from './components/ScrollToTop'
import Home from './pages/Home'
import QueHacemos from './pages/QueHacemos'
import QuienesSomos from './pages/QuienesSomos'
import Contacto from './pages/Contacto'
import NotFound from './pages/NotFound'

export default function App() {
  const [theme, setTheme] = useState('dark')

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    document.documentElement.setAttribute('data-theme', next)
  }

  return (
    <BrowserRouter>
      <ScrollToTop />
      <Layout theme={theme} toggleTheme={toggleTheme}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/que-hacemos" element={<QueHacemos />} />
          {/* Las tres rutas de la era Clarity redirigen en vez de desaparecer: hay enlaces
              vivos en propuestas y anuncios de abril, y un 404 pierde a alguien que ya venía. */}
          <Route path="/sistema-inteligente-ventas" element={<Navigate to="/que-hacemos" replace />} />
          <Route path="/estrategia-creativa" element={<Navigate to="/que-hacemos" replace />} />
          <Route path="/cultura-ia" element={<Navigate to="/que-hacemos" replace />} />
          <Route path="/quienes-somos" element={<QuienesSomos />} />
          <Route path="/contacto" element={<Contacto />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  )
}