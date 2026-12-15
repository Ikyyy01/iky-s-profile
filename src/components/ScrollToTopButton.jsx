import { useState, useEffect } from 'react'

const styles = `
  .scroll-top-btn {
    position: fixed;
    right: 24px;
    bottom: 24px;
    z-index: 600;
    width: 52px;
    height: 52px;
    border-radius: 50%;
    background: var(--surface-scroll-btn);
    border: 2px solid var(--border-paper-strong);
    box-shadow: var(--shadow-float);
    color: var(--meadow-deep);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.35rem;
    font-weight: 800;
    transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.3s ease, opacity 0.25s ease;
    opacity: 0;
    pointer-events: none;
    transform: translateY(12px) scale(0.9);
  }
  .scroll-top-btn.visible {
    opacity: 1;
    pointer-events: auto;
    transform: translateY(0) scale(1);
  }
  .scroll-top-btn:hover {
    transform: translateY(-5px) rotate(-4deg) scale(1.06);
    background: var(--btn-warm-bg);
    color: var(--btn-warm-ink);
    box-shadow: var(--shadow-float), 0 0 22px rgba(248, 192, 96, 0.36);
  }
  .scroll-top-btn:active {
    transform: translateY(0) scale(0.96);
  }
  @media (max-width: 768px) {
    .scroll-top-btn {
      right: 16px;
      bottom: 16px;
      width: 46px;
      height: 46px;
    }
  }
`

export default function ScrollToTopButton() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 420)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
      <style>{styles}</style>
      <button
        type="button"
        className={`scroll-top-btn${visible ? ' visible' : ''}`}
        onClick={scrollToTop}
        aria-label="Scroll to top"
        title="Back to top"
      >
        ↑
      </button>
    </>
  )
}
