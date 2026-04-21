import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AppProvider, useApp } from './context/AppContext'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { StickyCTA } from './components/StickyCTA'
import { TweaksPanel } from './components/TweaksPanel'
import HomePage from './pages/Home'
import WorkPage from './pages/Work'
import ServicesPage from './pages/Services'
import AboutPage from './pages/About'
import ContactPage from './pages/Contact'

const PAGE_LABELS = {
  '/':         'Home',
  '/work':     'Work',
  '/services': 'Services',
  '/about':    'About',
  '/contact':  'Contact',
}

function SiteLayout() {
  const { theme, setTheme, tweaks, update, editMode } = useApp()
  const { pathname } = useLocation()
  const active = PAGE_LABELS[pathname] ?? ''

  return (
    <div className="min-h-screen relative overflow-x-hidden" style={{ background: 'var(--bg)' }}>
      <Header active={active} theme={theme} setTheme={setTheme} />
      <main>
        <Routes>
          <Route path="/"         element={<HomePage />} />
          <Route path="/work"     element={<WorkPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/about"    element={<AboutPage />} />
          <Route path="/contact"  element={<ContactPage />} />
        </Routes>
      </main>
      <Footer />
      <StickyCTA />
      <TweaksPanel tweaks={tweaks} update={update} editMode={editMode} theme={theme} setTheme={setTheme} />
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <SiteLayout />
      </AppProvider>
    </BrowserRouter>
  )
}
