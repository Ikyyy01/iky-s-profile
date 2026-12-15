import { useState, useEffect } from 'react'
import { NavLink, Link } from 'react-router-dom'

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
    background: rgba(255, 253, 247, 0.82);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border: 1.5px solid rgba(84, 110, 86, 0.2);
    box-shadow: 0 8px 26px -6px rgba(52, 78, 56, 0.12);
    transition: background-color 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
  }
  .navbar.scrolled {
    background: rgba(255, 253, 247, 0.95);
    border-color: rgba(84, 110, 86, 0.3);
    box-shadow: 0 14px 34px -8px rgba(46, 72, 50, 0.18);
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
    background: var(--sun-tint);
    border: 1.5px solid rgba(196, 152, 52, 0.35);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    box-shadow: 0 3px 8px rgba(72, 60, 38, 0.1);
    flex-shrink: 0;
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
    background: rgba(243, 233, 210, 0.55);
    border: 1px solid rgba(122, 104, 74, 0.14);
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
    background: rgba(255, 253, 247, 0.8);
    transform: translateY(-1px);
  }
  .nav-links a.active {
    background: var(--leaf-tint);
    color: var(--meadow-deep);
    box-shadow: 0 3px 10px rgba(66, 108, 64, 0.14);
  }
  .nav-actions {
    display: flex;
    align-items: center;
    gap: 10px;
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
    background: rgba(255, 253, 247, 0.97);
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

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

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
              <a href="mailto:riskyjanuarlbs01@gmail.com" className="sticker-btn warm nav-cta">Let&apos;s Talk</a>
              <button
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
