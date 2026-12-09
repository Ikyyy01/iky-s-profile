import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Cursor from './components/Cursor'
import ClickFX from './components/ClickFX'
import WebBackground from './components/WebBackground'
import Loader from './components/Loader'
import ScrollToTopButton from './components/ScrollToTopButton'
import Home from './pages/Home'
import About from './pages/About'
import Portfolio from './pages/Portfolio'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'
import FaceCalibrate from './pages/FaceCalibrate'

/* Transisi halaman: masuk berayun dari atas seperti bergelantung di jaring (spring elastis) */
const PageWrapper = ({ children }) => (
  <motion.div
    style={{ transformOrigin: '50% 0' }}
    initial={{ opacity: 0, y: -140, rotate: -2.5 }}
    animate={{
      opacity: 1,
      y: 0,
      rotate: 0,
      transition: { type: 'spring', stiffness: 90, damping: 9, mass: 0.9 },
    }}
    exit={{
      opacity: 0,
      y: -80,
      rotate: 2,
      transition: { duration: 0.28, ease: 'easeIn' },
    }}
  >
    {children}
  </motion.div>
)

/* Filter chromatic aberration (merah/cyan terpisah). Dipakai lewat filter: url(#chroma-*) di index.css */
function GlitchFilters() {
  const make = (id, dx, dy) => (
    <filter id={id} x="-5%" y="-5%" width="110%" height="110%" colorInterpolationFilters="sRGB">
      <feColorMatrix in="SourceGraphic" type="matrix" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="r" />
      <feColorMatrix in="SourceGraphic" type="matrix" values="0 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0" result="gb" />
      <feOffset in="r" dx={dx} dy={dy} result="ro" />
      <feOffset in="gb" dx={-dx} dy={-dy} result="gbo" />
      <feBlend in="ro" in2="gbo" mode="screen" />
    </filter>
  )

  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
      <defs>
        {make('chroma-a', 5, 0)}
        {make('chroma-b', -6, 1)}
        {make('chroma-c', 3, -2)}
      </defs>
    </svg>
  )
}

export default function App() {
  const location = useLocation()

  return (
    <>
      <Loader />
      <GlitchFilters />
      <WebBackground />
      <Cursor />
      <ClickFX />
      <Navbar />
      <AnimatePresence mode="wait" onExitComplete={() => window.scrollTo(0, 0)}>
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<PageWrapper><Home /></PageWrapper>} />
          <Route path="/about" element={<PageWrapper><About /></PageWrapper>} />
          <Route path="/portfolio" element={<PageWrapper><Portfolio /></PageWrapper>} />
          <Route path="/contact" element={<PageWrapper><Contact /></PageWrapper>} />
          {import.meta.env.DEV && <Route path="/calibrate" element={<PageWrapper><FaceCalibrate /></PageWrapper>} />}
          <Route path="*" element={<PageWrapper><NotFound /></PageWrapper>} />
        </Routes>
      </AnimatePresence>
      <ScrollToTopButton />
      <Footer />
    </>
  )
}
