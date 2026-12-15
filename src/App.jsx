import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Cursor from './components/Cursor'
import Loader from './components/Loader'
import ScrollToTopButton from './components/ScrollToTopButton'
import AmbientParticles from './components/AmbientParticles'
import { SkyBackground, WatercolorCloud } from './components/GhibliScenery'
import { useTheme } from './context/ThemeContext'
import Home from './pages/Home'
import About from './pages/About'
import Portfolio from './pages/Portfolio'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname])
  return null
}

function PageWrapper({ children, variant = 'day' }) {
  const shouldReduceMotion = useReducedMotion()
  const { isDark } = useTheme()

  if (shouldReduceMotion) {
    return <div className="page-wrapper">{children}</div>
  }

  return (
    <motion.div
      className="page-wrapper"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Gentle Drifting Cloud Veil on Route Enter */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0.72, x: -40 }}
        animate={{ opacity: 0, x: 90 }}
        transition={{ duration: 0.85, ease: 'easeOut' }}
        style={{
          position: 'fixed',
          top: '110px',
          left: '10%',
          width: '280px',
          pointerEvents: 'none',
          zIndex: 50,
        }}
      >
        <WatercolorCloud tint={isDark ? 'night' : variant} />
      </motion.div>
      {children}
    </motion.div>
  )
}

export default function App() {
  const location = useLocation()
  const isSunset = location.pathname === '/contact'
  const variant = isSunset ? 'sunset' : 'day'

  return (
    <>
      <Loader />
      <ScrollToTop />
      <Cursor />
      <AmbientParticles mode={variant} />
      <SkyBackground variant={variant} />
      <Navbar />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<PageWrapper variant="day"><Home /></PageWrapper>} />
          <Route path="/about" element={<PageWrapper variant="day"><About /></PageWrapper>} />
          <Route path="/portfolio" element={<PageWrapper variant="day"><Portfolio /></PageWrapper>} />
          <Route path="/contact" element={<PageWrapper variant="sunset"><Contact /></PageWrapper>} />
          <Route path="*" element={<PageWrapper variant="day"><NotFound /></PageWrapper>} />
        </Routes>
      </AnimatePresence>
      <ScrollToTopButton />
      <Footer />
    </>
  )
}
