import { useEffect, useState } from 'react'

const css = `
  .sv-loader {
    position: fixed; inset: 0;
    z-index: 10001;
    display: flex; align-items: center; justify-content: center;
    overflow: hidden;
    background-color: var(--color-primary);
    background-image: radial-gradient(rgba(10,10,10,.22) 22%, transparent 24%);
    background-size: 10px 10px;
    clip-path: circle(150% at 50% 45%);
    transition: clip-path .7s cubic-bezier(.7, 0, .2, 1);
  }
  .sv-loader.leaving { clip-path: circle(0% at 50% 45%); }

  /* seluruh grup bergelantung dari benang di atas layar */
  .sv-hang {
    position: absolute; top: 0; left: 50%;
    display: flex; flex-direction: column; align-items: center;
    width: min(78vw, 480px);
    margin-left: calc(min(78vw, 480px) / -2);
    transform-origin: 50% 0;
    animation: sv-swing 1.15s ease-out both;
  }
  .sv-thread { width: 4px; height: 24vh; background: #fff; box-shadow: 0 0 0 2px var(--color-ink); }
  .sv-eyes { width: 100%; height: auto; margin-top: -2px; overflow: visible; }
  .sv-eye {
    fill: #fff; stroke: var(--color-ink); stroke-width: 7; stroke-linejoin: round;
    transform-box: fill-box; transform-origin: 50% 50%;
    animation: sv-eye-open .6s steps(6, end) 1.1s both;
  }
  .sv-title {
    margin-top: 10px;
    font-family: var(--font-display);
    font-size: clamp(3.5rem, 12vw, 6rem);
    line-height: 1;
    letter-spacing: .05em;
    color: #fff;
    text-shadow: 4px 4px 0 var(--color-ink);
    -webkit-text-stroke: 2px var(--color-ink);
    paint-order: stroke fill;
    animation: sv-pop .45s steps(4, end) 1.7s both;
  }

  @keyframes sv-swing {
    0%   { translate: 0 -100%; rotate: -16deg; }
    40%  { translate: 0 0; rotate: 10deg; }
    62%  { rotate: -5deg; }
    82%  { rotate: 2deg; }
    100% { rotate: 0deg; }
  }
  @keyframes sv-eye-open {
    from { transform: scaleY(.04); }
    to   { transform: scaleY(1); }
  }
  @keyframes sv-pop {
    from { opacity: 0; scale: .5; }
    to   { opacity: 1; scale: 1; }
  }
`

const HOLD_MS = 2600 // lama loader ditampilkan sebelum iris menutup
const LEAVE_MS = 750

export default function Loader() {
  const [phase, setPhase] = useState(() => {
    try { return sessionStorage.getItem('iky-loaded') ? 'gone' : 'show' } catch { return 'show' }
  })

  useEffect(() => {
    if (phase === 'gone') return
    const t1 = setTimeout(() => setPhase('leaving'), HOLD_MS)
    const t2 = setTimeout(() => {
      setPhase('gone')
      try { sessionStorage.setItem('iky-loaded', '1') } catch { /* abaikan */ }
    }, HOLD_MS + LEAVE_MS)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [phase === 'gone'])

  if (phase === 'gone') return null

  return (
    <div className={`sv-loader${phase === 'leaving' ? ' leaving' : ''}`} role="status" aria-label="Loading">
      <style>{css}</style>
      <div className="sv-hang">
        <div className="sv-thread" />
        <svg className="sv-eyes" viewBox="0 0 300 140" aria-hidden="true">
          <path className="sv-eye" d="M18 22 C70 6 118 28 134 78 C100 104 44 104 22 70 C14 52 12 36 18 22 Z" />
          <path className="sv-eye" d="M282 22 C230 6 182 28 166 78 C200 104 256 104 278 70 C286 52 288 36 282 22 Z" />
        </svg>
        <div className="sv-title">IKY.</div>
      </div>
    </div>
  )
}
