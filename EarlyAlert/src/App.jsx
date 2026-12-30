import { useEffect } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Header from './components/Header.jsx'
import { STRINGS } from './data/strings.js'
import About from './pages/About.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Home from './pages/Home.jsx'
import Login from './pages/Login.jsx'
import Portal from './pages/Portal.jsx'
import Report from './pages/Report.jsx'
import Tips from './pages/Tips.jsx'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0 })
  }, [pathname])
  return null
}

function AppLayout() {
  const { pathname } = useLocation()
  const isDarkPage = pathname === '/about'

  return (
    <div className={`app-shell${isDarkPage ? ' app-shell-dark' : ''}`}>
      <ScrollToTop />
      <Header />
      <main className={`container main-content${isDarkPage ? ' main-content-dark' : ''}`}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/report" element={<Report />} />
          <Route path="/area/:pincode" element={<Dashboard />} />
          <Route path="/tips" element={<Tips />} />
          <Route path="/about" element={<About />} />
          <Route path="/login" element={<Login />} />
          <Route path="/portal" element={<Portal />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <footer className="site-footer">
        <div className="container footer-inner">
          <p className="footer-text">{STRINGS.app.footerDisclaimer}</p>
          <a href="tel:112" className="footer-emergency">
            {STRINGS.app.emergencyShortcut}
          </a>
        </div>
      </footer>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  )
}
