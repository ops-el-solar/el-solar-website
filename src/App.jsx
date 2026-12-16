import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import ScrollToTop from './components/ScrollToTop'
import Home from './pages/Home'
import QueHacemos from './pages/QueHacemos'
import QuienesSomos from './pages/QuienesSomos'
import Contacto from './pages/Contacto'
import NotFound from './pages/NotFound'

export default function App() {
    /* Claro por defecto: la mayor parte del contenido es texto —los escalones, los precios,
     lo que incluye cada uno— y en claro se lee mejor. El oscuro sigue disponible en el
     interruptor y se recuerda entre visitas. */
  const [theme, setTheme] = useState(
    () => (typeof localStorage !== 'undefined' && localStorage.getItem('tema')) || 'light'
  )

  /* El atributo se aplicaba solo al pulsar el interruptor, así que al cargar la página el
     tema guardado no se respetaba: entrabas siempre en el de por defecto. */
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try { localStorage.setItem('tema', theme) } catch { /* modo privado */ }
  }, [theme])

  const toggleTheme = () => setTheme(theme === 'dark' ? 'light' : 'dark')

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