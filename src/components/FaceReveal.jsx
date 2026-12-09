import { useEffect, useMemo, useRef } from 'react'

/* ---------- Web SVG (dibuat sekali, bentuknya jaring laba-laba) ---------- */
function buildWebPaths(cx = 50, cy = 56, spokes = 14, rings = 7, maxR = 90) {
  const pts = (r) =>
    Array.from({ length: spokes }, (_, i) => {
      const a = (i / spokes) * Math.PI * 2 - Math.PI / 2
      return [cx + Math.cos(a) * r, cy + Math.sin(a) * r]
    })

  const spokePath = pts(maxR).map(([x, y]) => `M${cx} ${cy}L${x.toFixed(1)} ${y.toFixed(1)}`).join('')

  const ringPaths = Array.from({ length: rings }, (_, k) => {
    const r = ((k + 1) / rings) * maxR
    const p = pts(r)
    const sag = r * 0.12 // jaring "melorot" ke dalam
    let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`
    for (let i = 1; i <= spokes; i++) {
      const [x, y] = p[i % spokes]
      const [px, py] = p[i - 1]
      const mx = (x + px) / 2
      const my = (y + py) / 2
      const dx = cx - mx
      const dy = cy - my
      const len = Math.hypot(dx, dy) || 1
      d += `Q${(mx + (dx / len) * sag).toFixed(1)} ${(my + (dy / len) * sag).toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}`
    }
    return d
  })

  return spokePath + ringPaths.join('')
}

const css = `
  .face-reveal {
    --x: 50%;
    --y: 50%;
    --r: 0.01px;
    --o: 0;
    position: relative;
    width: 100%;
    aspect-ratio: 4 / 5;
    overflow: hidden;
    touch-action: pan-y;
    user-select: none;
    -webkit-user-select: none;
  }
  .face-reveal > * { pointer-events: none; }

  .fr-back, .fr-front { position: absolute; inset: 0; width: 100%; height: 100%; }
  .fr-back img, .fr-front img { width: 100%; height: 100%; object-fit: cover; display: block; }

  /* Layer atas = "Spider" , di-mask bolong di posisi kursor */
  .fr-front {
    --hole: radial-gradient(circle var(--r) at var(--x) var(--y), transparent 96%, #000 100%);
    -webkit-mask-image: var(--hole);
            mask-image: var(--hole);
    background: #0b1e5b;
    isolation: isolate;
  }
  .fr-front img.fr-duo { filter: grayscale(1) contrast(1.35) brightness(1.05); }
  .fr-front::before { /* wash merah-biru */
    content: '';
    position: absolute; inset: 0; z-index: 1;
    background: linear-gradient(115deg, #e62429 0%, #e62429 48%, #1a3fd0 52%, #0b1e5b 100%);
    mix-blend-mode: multiply;
  }
  .fr-front::after { /* halftone ala komik */
    content: '';
    position: absolute; inset: 0; z-index: 2;
    background-image: radial-gradient(rgba(20,20,20,.55) 22%, transparent 24%);
    background-size: 7px 7px;
    mix-blend-mode: multiply;
    opacity: .55;
  }
  .fr-web {
    position: absolute; inset: 0; z-index: 3;
    width: 100%; height: 100%;
    fill: none; stroke: rgba(20,20,20,.85); stroke-width: .45; stroke-linecap: round;
  }

  /* Cincin tepi lingkaran, gaya neubrutalism */
  .fr-ring {
    position: absolute; z-index: 5;
    left: var(--x); top: var(--y);
    width: calc(var(--r) * 2); height: calc(var(--r) * 2);
    transform: translate(-50%, -50%);
    border: 4px solid var(--color-ink);
    border-radius: 50%;
    box-shadow: 5px 5px 0 var(--color-ink), inset 0 0 0 3px #e62429;
    opacity: var(--o);
  }

  /* Hint */
  .fr-hint {
    position: absolute; z-index: 6; left: 12px; bottom: 12px;
    padding: 6px 10px;
    border: var(--border-width) solid var(--color-ink);
    border-radius: var(--radius-sm);
    background: var(--color-primary);
    font-family: var(--font-mono); font-size: .7rem; font-weight: 700; text-transform: uppercase;
    box-shadow: var(--shadow-sm);
    transform: rotate(-4deg);
    transition: opacity .2s ease-out, transform .2s ease-out;
  }
  .face-reveal.is-active .fr-hint { opacity: 0; transform: rotate(-4deg) translateY(8px); }

  @media (prefers-reduced-motion: reduce) {
    .fr-hint { transition: none; }
  }
`

export default function FaceReveal({
  back,
  front = null,
  alt = '',
  radius = 130,
  hint = 'Hover = muka asli',
}) {
  const ref = useRef(null)
  const webPath = useMemo(() => buildWebPaths(), [])

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const lerpPos = reduce ? 1 : 0.18
    const lerpRad = reduce ? 1 : 0.14

    let w = el.clientWidth
    let h = el.clientHeight
    let tx = w / 2, ty = h / 2 // target posisi
    let x = tx, y = ty
    let r = 0, tr = 0
    let raf = 0
    let hasPointer = false

    const ro = new ResizeObserver(() => { w = el.clientWidth; h = el.clientHeight })
    ro.observe(el)

    const setTarget = (e) => {
      // offsetX/Y sudah memperhitungkan rotasi parent (card dimiringkan)
      tx = e.offsetX
      ty = e.offsetY
      tr = radius
      hasPointer = true
      el.classList.add('is-active')
    }
    const onLeave = () => { tr = 0; hasPointer = false }

    // Intro: lingkaran "napas" sekali biar orang tau ada efeknya
    let introT = 0
    const intro = () => {
      if (hasPointer || reduce) return
      introT += 0.04
      if (introT < Math.PI) {
        tr = Math.sin(introT) * radius * 0.55
        tx = w * 0.5
        ty = h * 0.38
        requestAnimationFrame(intro)
      } else {
        tr = 0
      }
    }
    const introTimer = setTimeout(() => requestAnimationFrame(intro), 900)

    const loop = () => {
      x += (tx - x) * lerpPos
      y += (ty - y) * lerpPos
      r += (tr - r) * lerpRad
      el.style.setProperty('--x', x.toFixed(1) + 'px')
      el.style.setProperty('--y', y.toFixed(1) + 'px')
      el.style.setProperty('--r', Math.max(r, 0.01).toFixed(1) + 'px')
      el.style.setProperty('--o', Math.min(1, r / 24).toFixed(2))
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)

    el.addEventListener('pointermove', setTarget)
    el.addEventListener('pointerdown', setTarget)
    el.addEventListener('pointerleave', onLeave)
    el.addEventListener('pointercancel', onLeave)
    el.addEventListener('pointerup', (e) => { if (e.pointerType === 'touch') onLeave() })

    return () => {
      clearTimeout(introTimer)
      cancelAnimationFrame(raf)
      ro.disconnect()
      el.removeEventListener('pointermove', setTarget)
      el.removeEventListener('pointerdown', setTarget)
      el.removeEventListener('pointerleave', onLeave)
      el.removeEventListener('pointercancel', onLeave)
    }
  }, [radius])

  return (
    <div ref={ref} className="face-reveal">
      <style>{css}</style>

      {/* Bawah: foto asli */}
      <div className="fr-back">
        <img src={back} alt={alt} draggable="false" />
      </div>

      {/* Atas: versi "Spider" (bolong di posisi kursor) */}
      <div className="fr-front" aria-hidden="true">
        <img className={front ? '' : 'fr-duo'} src={front || back} alt="" draggable="false" />
        {!front && (
          <svg className="fr-web" viewBox="0 0 100 125" preserveAspectRatio="xMidYMid slice">
            <path d={webPath} />
          </svg>
        )}
      </div>

      <div className="fr-ring" aria-hidden="true" />
      {hint && <div className="fr-hint" aria-hidden="true">{hint}</div>}
    </div>
  )
}
