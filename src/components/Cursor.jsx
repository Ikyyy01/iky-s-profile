import { useEffect, useRef } from 'react'

const css = `
  .web-canvas {
    position: fixed; inset: 0;
    width: 100%; height: 100%;
    pointer-events: none;
    z-index: 9998;
  }
  .web-ring, .web-dot {
    position: fixed; left: 0; top: 0;
    pointer-events: none;
    border-radius: 50%;
    will-change: transform;
    transition: opacity .25s ease;
  }
  .web-ring {
    z-index: 10003;
    width: 34px; height: 34px; margin: -17px 0 0 -17px;
    border: 3px solid #fff;
    box-shadow: 0 0 0 2px var(--color-ink);
    transition: width .18s ease-out, height .18s ease-out, margin .18s ease-out,
                background-color .18s ease-out, border-color .18s ease-out, opacity .25s ease;
  }
  .web-ring.hover {
    width: 58px; height: 58px; margin: -29px 0 0 -29px;
    background: rgba(0, 229, 255, .25);
    border-color: var(--color-secondary);
  }
  .web-ring.down { width: 22px; height: 22px; margin: -11px 0 0 -11px; background: rgba(230, 36, 41, .6); }
  .web-dot {
    z-index: 10004;
    width: 10px; height: 10px; margin: -5px 0 0 -5px;
    background: var(--color-primary);
    border: 2px solid var(--color-ink);
  }
  .web-ring.hidden, .web-dot.hidden { opacity: 0; }

  @media (max-width: 1024px), (pointer: coarse) {
    .web-canvas, .web-ring, .web-dot { display: none; }
  }
`

const LIFE = 900 // ms jejak jaring sebelum hilang
const SHOOT_MS = 180 // durasi "tembak jaring" pas hover

export default function Cursor() {
  const canvasRef = useRef(null)
  const ringRef = useRef(null)
  const dotRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(max-width: 1024px), (pointer: coarse)').matches) return

    const canvas = canvasRef.current
    const ring = ringRef.current
    const dot = dotRef.current
    if (!canvas || !ring || !dot) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const ctx = canvas.getContext('2d')
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    const resize = () => {
      canvas.width = window.innerWidth * dpr
      canvas.height = window.innerHeight * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    let mx = -100, my = -100
    let rx = -100, ry = -100
    let pts = []
    let last = null
    let hover = null
    let hoverT = 0
    let raf = 0

    const onMove = (e) => {
      mx = e.clientX
      my = e.clientY
      ring.classList.remove('hidden')
      dot.classList.remove('hidden')
      if (reduce) return
      if (!last || Math.hypot(mx - last.x, my - last.y) > 8) {
        last = { x: mx, y: my, t: performance.now() }
        pts.push(last)
        if (pts.length > 70) pts.shift()
      }
    }

    const onOver = (e) => {
      const el = e.target.closest ? e.target.closest('a, button, [role="button"]') : null
      if (el !== hover) {
        hover = el
        hoverT = performance.now()
        ring.classList.toggle('hover', !!el)
      }
    }

    const onDown = () => ring.classList.add('down')
    const onUp = () => ring.classList.remove('down')
    const onLeaveWindow = () => {
      ring.classList.add('hidden')
      dot.classList.add('hidden')
    }

    const line = (x1, y1, x2, y2) => {
      ctx.beginPath()
      ctx.moveTo(x1, y1)
      ctx.lineTo(x2, y2)
      ctx.stroke()
    }

    const draw = (now) => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)
      ctx.lineCap = 'round'

      pts = pts.filter((p) => now - p.t < LIFE)

      // 1) benang utama
      for (let i = 1; i < pts.length; i++) {
        const a = pts[i - 1]
        const b = pts[i]
        const k = 1 - (now - b.t) / LIFE
        ctx.strokeStyle = `rgba(255,255,255,${(k * 0.9).toFixed(3)})`
        ctx.lineWidth = 1.6 * k + 0.4
        line(a.x, a.y, b.x, b.y)
      }

      // 2) benang silang -> jadi pola jaring
      for (let i = 4; i < pts.length; i += 2) {
        const b = pts[i]
        const k = 1 - (now - b.t) / LIFE
        ctx.strokeStyle = `rgba(255,255,255,${(k * 0.32).toFixed(3)})`
        ctx.lineWidth = 0.8
        for (const gap of [4, 8]) {
          const a = pts[i - gap]
          if (!a) continue
          if (Math.hypot(a.x - b.x, a.y - b.y) > 170) continue
          line(a.x, a.y, b.x, b.y)
        }
      }

      // 3) web-shoot: tembak jaring ke 2 sudut terdekat elemen yang di-hover
      if (hover && !reduce) {
        const r = hover.getBoundingClientRect()
        const corners = [
          [r.left, r.top], [r.right, r.top], [r.right, r.bottom], [r.left, r.bottom],
        ].sort((p, q) => Math.hypot(p[0] - mx, p[1] - my) - Math.hypot(q[0] - mx, q[1] - my))

        const t = Math.min(1, (now - hoverT) / SHOOT_MS)
        const prog = 1 - Math.pow(1 - t, 3)

        for (const [tx, ty] of corners.slice(0, 2)) {
          const ex = mx + (tx - mx) * prog
          const ey = my + (ty - my) * prog
          const cx = (mx + ex) / 2
          const cy = (my + ey) / 2 + 16 * (1 - prog)

          // garis tinta di bawah supaya kebaca di background putih maupun gelap
          for (const [color, width] of [['#0A0A0A', 4.5], ['#FFFFFF', 2]]) {
            ctx.strokeStyle = color
            ctx.lineWidth = width
            ctx.beginPath()
            ctx.moveTo(mx, my)
            ctx.quadraticCurveTo(cx, cy, ex, ey)
            ctx.stroke()
          }

          // percikan kecil pas jaring nempel
          if (t >= 1) {
            ctx.strokeStyle = '#FFFFFF'
            ctx.lineWidth = 2
            for (let a = 0; a < 6; a++) {
              const ang = (a / 6) * Math.PI * 2
              line(tx + Math.cos(ang) * 3, ty + Math.sin(ang) * 3, tx + Math.cos(ang) * 8, ty + Math.sin(ang) * 8)
            }
          }
        }
      }

      // kursor: titik ikut persis, ring ketinggalan sedikit
      rx += (mx - rx) * 0.2
      ry += (my - ry) * 0.2
      dot.style.transform = `translate3d(${mx}px, ${my}px, 0)`
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`

      raf = requestAnimationFrame(draw)
    }
    raf = requestAnimationFrame(draw)

    document.addEventListener('mousemove', onMove)
    document.addEventListener('mouseover', onOver)
    document.addEventListener('mousedown', onDown)
    document.addEventListener('mouseup', onUp)
    document.documentElement.addEventListener('mouseleave', onLeaveWindow)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      document.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseover', onOver)
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('mouseup', onUp)
      document.documentElement.removeEventListener('mouseleave', onLeaveWindow)
    }
  }, [])

  return (
    <>
      <style>{css}</style>
      <canvas ref={canvasRef} className="web-canvas" aria-hidden="true" />
      <div ref={ringRef} className="web-ring hidden" aria-hidden="true" />
      <div ref={dotRef} className="web-dot hidden" aria-hidden="true" />
    </>
  )
}
