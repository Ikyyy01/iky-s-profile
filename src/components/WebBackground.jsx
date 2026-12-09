import { useEffect, useMemo, useRef } from 'react'

/* Jaring seperempat lingkaran yang berpusat di pojok kiri-atas SVG (0,0). */
function buildCornerWeb(spokes = 9, rings = 9, size = 560) {
  const pt = (r, i) => {
    const a = (i / (spokes - 1)) * (Math.PI / 2)
    return [r * Math.cos(a), r * Math.sin(a)]
  }

  let d = ''
  for (let i = 0; i < spokes; i++) {
    const [x, y] = pt(size, i)
    d += `M0 0L${x.toFixed(1)} ${y.toFixed(1)}`
  }

  for (let k = 1; k <= rings; k++) {
    const r = size * Math.pow(k / rings, 1.15)
    for (let i = 1; i < spokes; i++) {
      const [x0, y0] = pt(r, i - 1)
      const [x1, y1] = pt(r, i)
      const mx = (x0 + x1) / 2
      const my = (y0 + y1) / 2
      const len = Math.hypot(mx, my) || 1
      const sag = r * 0.1 // benang melorot ke arah pusat
      const cx = mx - (mx / len) * sag
      const cy = my - (my / len) * sag
      d += `M${x0.toFixed(1)} ${y0.toFixed(1)}Q${cx.toFixed(1)} ${cy.toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}`
    }
  }
  return d
}

const css = `
  .web-bg {
    position: fixed;
    z-index: -1;
    width: min(48vw, 560px);
    aspect-ratio: 1;
    pointer-events: none;
    will-change: transform;
  }
  .web-bg svg { width: 100%; height: 100%; display: block; fill: none; stroke: rgba(255,255,255,.17); stroke-width: 1.6; stroke-linecap: round; }
  .web-bg.tl { top: 0; left: 0; }
  .web-bg.br { bottom: 0; right: 0; transform: rotate(180deg); }
  @media (max-width: 700px) { .web-bg { width: 70vw; } }
`

export default function WebBackground() {
  const tl = useRef(null)
  const br = useRef(null)
  const path = useMemo(() => buildCornerWeb(), [])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let ticking = false
    const apply = () => {
      const p = Math.min(window.scrollY, 1500)
      if (tl.current) tl.current.style.transform = `translate3d(${-p * 0.05}px, ${-p * 0.12}px, 0) rotate(${p * 0.004}deg)`
      if (br.current) br.current.style.transform = `translate3d(${p * 0.05}px, ${p * 0.12}px, 0) rotate(${180 + p * 0.004}deg)`
      ticking = false
    }
    const onScroll = () => {
      if (!ticking) {
        ticking = true
        requestAnimationFrame(apply)
      }
    }
    apply()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <style>{css}</style>
      <div ref={tl} className="web-bg tl" aria-hidden="true">
        <svg viewBox="0 0 560 560"><path d={path} /></svg>
      </div>
      <div ref={br} className="web-bg br" aria-hidden="true">
        <svg viewBox="0 0 560 560"><path d={path} /></svg>
      </div>
    </>
  )
}
