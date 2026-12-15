import { useState, useEffect } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { useTheme } from '../context/ThemeContext'

const styles = `
  .navbar-wrap {
    position: fixed;
    top: 14px;
    left: 0;
    right: 0;
    z-index: 500;
    padding: 0 20px;
    transition: top 0.3s ease;
  }
  .navbar {
    max-width: 1140px;
    margin: 0 auto;
    border-radius: 999px;
    background: var(--surface-navbar);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border: 1.5px solid var(--border-paper);
    box-shadow: var(--shadow-soft);
    transition: background-color 0.35s ease, box-shadow 0.35s ease, border-color 0.35s ease;
  }
  .navbar.scrolled {
    background: var(--surface-navbar-scrolled);
    border-color: var(--border-paper-strong);
    box-shadow: var(--shadow-float);
  }
  .nav-inner {
    padding: 10px 18px 10px 14px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
  }
  .nav-logo {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    font-family: var(--font-display);
    font-weight: 800;
    font-size: 1.22rem;
    color: var(--ink-main);
    text-decoration: none;
    letter-spacing: -0.01em;
    transition: transform 0.25s ease;
  }
  .nav-logo:hover {
    transform: translateY(-1px);
  }
  .nav-logo-badge {
    width: 38px;
    height: 38px;
    border-radius: 50%;
    background: #FFF8E7;
    border: 1.5px solid rgba(214, 164, 52, 0.45);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    box-shadow: 0 3px 8px rgba(32, 26, 18, 0.14);
    flex-shrink: 0;
  }
  html[data-theme="dark"] .nav-logo-badge {
    box-shadow: 0 0 14px rgba(248, 192, 96, 0.28);
  }
  .nav-logo-badge img {
    width: 28px;
    height: 28px;
    object-fit: contain;
  }
  .nav-links {
    display: flex;
    align-items: center;
    gap: 6px;
    list-style: none;
    padding: 4px;
    border-radius: 999px;
    background: var(--surface-nav-pills);
    border: 1px solid var(--border-paper);
  }
  .nav-links a {
    display: inline-flex;
    align-items: center;
    padding: 8px 18px;
    border-radius: 999px;
    text-decoration: none;
    font-family: var(--font-rounded);
    font-weight: 600;
    font-size: 0.94rem;
    color: var(--ink-soft);
    transition: background-color 0.25s ease, color 0.25s ease, transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.25s ease;
  }
  .nav-links a:hover {
    color: var(--ink-main);
    background: var(--surface-nav-hover);
    transform: translateY(-1px);
  }
  .nav-links a.active {
    background: var(--leaf-tint);
    color: var(--tag-leaf-ink);
    box-shadow: 0 3px 10px rgba(42, 74, 48, 0.16);
  }
  html[data-theme="dark"] .nav-links a.active {
    box-shadow: 0 0 14px rgba(158, 226, 140, 0.16);
  }
  .nav-actions {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  /* Celestial Sun <-> Moon Theme Toggle Button */
  .theme-toggle-btn {
    width: 42px;
    height: 42px;
    border-radius: 50%;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    position: relative;
    overflow: hidden;
    background: linear-gradient(145deg, #FFF8E3 0%, #FCE6A6 100%);
    border: 1.5px solid rgba(206, 154, 46, 0.42);
    color: #7A5310;
    box-shadow: var(--shadow-sticker);
    transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.3s ease, background 0.5s ease, border-color 0.5s ease;
    flex-shrink: 0;
  }
  html[data-theme="dark"] .theme-toggle-btn {
    background: linear-gradient(145deg, #212C52 0%, #342E5C 100%);
    border-color: rgba(248, 204, 114, 0.48);
    color: #FBE5A2;
    box-shadow: 0 6px 16px rgba(4, 7, 18, 0.6), 0 0 16px rgba(248, 198, 102, 0.26);
  }
  .theme-toggle-btn:hover {
    transform: translateY(-2px) scale(1.06);
  }
  html[data-theme="dark"] .theme-toggle-btn:hover {
    box-shadow: 0 8px 20px rgba(4, 7, 18, 0.7), 0 0 22px rgba(248, 198, 102, 0.42);
  }
  .theme-toggle-btn:active {
    transform: scale(0.95);
  }

  .nav-cta {
    min-height: 42px;
    padding: 8px 20px;
    font-size: 0.92rem;
    white-space: nowrap;
  }
  .hamburger {
    display: none;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 5px;
    width: 42px;
    height: 42px;
    border-radius: 50%;
    background: var(--surface-parchment);
    border: 1.5px solid var(--border-paper-strong);
    box-shadow: var(--shadow-sticker);
  }
  .hamburger span {
    width: 18px;
    height: 2.5px;
    background: var(--ink-main);
    border-radius: 99px;
    transition: transform 0.25s ease, opacity 0.2s ease;
  }
  .hamburger.open span:nth-child(1) {
    transform: translateY(7.5px) rotate(45deg);
  }
  .hamburger.open span:nth-child(2) {
    opacity: 0;
  }
  .hamburger.open span:nth-child(3) {
    transform: translateY(-7.5px) rotate(-45deg);
  }
  .mobile-menu {
    display: none;
    max-width: 1140px;
    margin: 10px auto 0;
    padding: 18px;
    border-radius: var(--radius-lg);
    background: var(--surface-mobile-menu);
    backdrop-filter: blur(14px);
    border: 1.5px solid var(--border-paper-strong);
    box-shadow: var(--shadow-float);
    gap: 10px;
  }
  .mobile-menu.open {
    display: grid;
  }
  .mobile-menu a {
    text-align: center;
    font-size: 0.98rem;
  }
  @media (max-width: 860px) {
    .navbar-wrap {
      top: 10px;
      padding: 0 12px;
    }
    .nav-links,
    .nav-cta {
      display: none;
    }
    .hamburger {
      display: inline-flex;
    }
    .nav-inner {
      padding: 8px 12px;
    }
  }
`

function SunMoonIcon({ isDark, reducedMotion }) {
  return (
    <motion.svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      initial={false}
      animate={{ rotate: isDark ? 360 : 0 }}
      transition={reducedMotion ? { duration: 0 } : { duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      {isDark ? (
        <motion.g
          key="moon"
          initial={reducedMotion ? false : { scale: 0.65, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={reducedMotion ? { duration: 0 } : { duration: 0.4, ease: 'easeOut' }}
        >
          <path
            d="M20.2 14.4A8.2 8.2 0 0 1 9.6 3.8a8.3 8.3 0 1 0 10.6 10.6Z"
            fill="#FBE5A2"
            stroke="#F7C968"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <circle cx="18.2" cy="5.6" r="1.2" fill="#D8F77C" />
          <circle cx="14.8" cy="8.2" r="0.75" fill="#FFF8E3" />
        </motion.g>
      ) : (
        <motion.g
          key="sun"
          initial={reducedMotion ? false : { scale: 0.65, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={reducedMotion ? { duration: 0 } : { duration: 0.4, ease: 'easeOut' }}
        >
          <circle cx="12" cy="12" r="4.6" fill="#F2B83B" stroke="#9A6812" strokeWidth="1.4" />
          <g stroke="#9A6812" strokeWidth="1.7" strokeLinecap="round">
            <line x1="12" y1="2.3" x2="12" y2="4.4" />
            <line x1="12" y1="19.6" x2="12" y2="21.7" />
            <line x1="2.3" y1="12" x2="4.4" y2="12" />
            <line x1="19.6" y1="12" x2="21.7" y2="12" />
            <line x1="5.1" y1="5.1" x2="6.6" y2="6.6" />
            <line x1="17.4" y1="17.4" x2="18.9" y2="18.9" />
            <line x1="18.9" y1="5.1" x2="17.4" y2="6.6" />
            <line x1="6.6" y1="17.4" x2="5.1" y2="18.9" />
          </g>
        </motion.g>
      )}
    </motion.svg>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { isDark, toggleTheme } = useTheme()
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const toggleLabel = isDark ? 'Aktifkan mode siang' : 'Aktifkan mode malam'

  return (
    <>
      <style>{styles}</style>
      <header className="navbar-wrap">
        <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
          <div className="nav-inner">
            <Link to="/" className="nav-logo">
              <span className="nav-logo-badge">
                <img src="/photo/logo_RJ.png" alt="RJ Logo" />
              </span>
              <span>Risky Januar</span>
            </Link>
            <ul className="nav-links">
              <li><NavLink to="/" end>Home</NavLink></li>
              <li><NavLink to="/about">About</NavLink></li>
              <li><NavLink to="/portfolio">Portfolio</NavLink></li>
              <li><NavLink to="/contact">Contact</NavLink></li>
            </ul>
            <div className="nav-actions">
              <button
                type="button"
                className="theme-toggle-btn"
                onClick={toggleTheme}
                aria-label={toggleLabel}
                aria-pressed={isDark}
                title={toggleLabel}
              >
                <SunMoonIcon isDark={isDark} reducedMotion={shouldReduceMotion} />
              </button>
              <a href="mailto:riskyjanuarlbs01@gmail.com" className="sticker-btn warm nav-cta">Let&apos;s Talk</a>
              <button
                type="button"
                className={`hamburger${menuOpen ? ' open' : ''}`}
                onClick={() => setMenuOpen((current) => !current)}
                aria-label="Toggle menu"
                aria-expanded={menuOpen}
              >
                <span /><span /><span />
              </button>
            </div>
          </div>
        </nav>

        <div className={`mobile-menu${menuOpen ? ' open' : ''}`}>
          <Link className="sticker-btn-outline" to="/" onClick={() => setMenuOpen(false)}>Home</Link>
          <Link className="sticker-btn-outline" to="/about" onClick={() => setMenuOpen(false)}>About</Link>
          <Link className="sticker-btn-outline" to="/portfolio" onClick={() => setMenuOpen(false)}>Portfolio</Link>
          <Link className="sticker-btn-outline" to="/contact" onClick={() => setMenuOpen(false)}>Contact</Link>
          <a href="mailto:riskyjanuarlbs01@gmail.com" className="sticker-btn warm">Let&apos;s Talk</a>
        </div>
      </header>
    </>
  )
}
