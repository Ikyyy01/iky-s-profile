import { useEffect, useRef } from 'react'

const SPARKLE_COUNT = 10

const css = `
  .ghibli-cursor-layer {
    position: fixed;
    inset: 0;
    pointer-events: none;
    z-index: 9999;
    overflow: hidden;
  }

  .ghibli-cursor-aura {
    position: fixed;
    top: 0;
    left: 0;
    width: 28px;
    height: 28px;
    margin-left: -14px;
    margin-top: -14px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(255, 238, 168, 0.55) 0%, rgba(147, 197, 120, 0.22) 60%, transparent 100%);
    border: 1.5px solid rgba(242, 193, 78, 0.55);
    box-shadow: 0 0 14px rgba(242, 193, 78, 0.35);
    transition: width 0.25s ease, height 0.25s ease, margin 0.25s ease, background-color 0.25s ease, border-color 0.25s ease, opacity 0.3s ease;
    will-change: transform;
    opacity: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 11px;
    color: rgba(214, 152, 34, 0.85);
  }

  .ghibli-cursor-aura.visible {
    opacity: 1;
  }

  .ghibli-cursor-aura.hovering {
    width: 44px;
    height: 44px;
    margin-left: -22px;
    margin-top: -22px;
    background: radial-gradient(circle, rgba(255, 241, 184, 0.65) 0%, rgba(240, 160, 131, 0.22) 65%, transparent 100%);
    border-color: rgba(94, 154, 87, 0.65);
  }

  .ghibli-sparkle {
    position: fixed;
    top: 0;
    left: 0;
    width: 10px;
    height: 10px;
    margin-left: -5px;
    margin-top: -5px;
    opacity: 0;
    will-change: transform, opacity;
    transition: transform 0.65s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.65s ease-out;
  }

  @media (max-width: 1024px), (pointer: coarse), (prefers-reduced-motion: reduce) {
    .ghibli-cursor-layer {
      display: none !important;
    }
  }
`

export default function Cursor() {
  const auraRef = useRef(null)
  const sparkleRefs = useRef([])

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const coarse = window.matchMedia('(pointer: coarse)').matches
    if (reduced || coarse || window.innerWidth <= 1024) return

    let rafId = null
    let targetX = -100
    let targetY = -100
    let currentX = -100
    let currentY = -100
    let lastSparkleTime = 0
    let lastSparkleX = 0
    let lastSparkleY = 0
    let sparkleIdx = 0
    let visible = false

    const spawnSparkle = (x, y) => {
      const el = sparkleRefs.current[sparkleIdx]
      sparkleIdx = (sparkleIdx + 1) % SPARKLE_COUNT
      if (!el) return

      const offsetX = (Math.random() - 0.5) * 16
      const offsetY = (Math.random() - 0.5) * 16
      const driftY = 12 + Math.random() * 14
      const scale = 0.65 + Math.random() * 0.65

      el.style.transition = 'none'
      el.style.opacity = '0.92'
      el.style.transform = `translate3d(${x + offsetX}px, ${y + offsetY}px, 0) scale(${scale}) rotate(0deg)`

      requestAnimationFrame(() => {
        if (!el) return
        el.style.transition = 'transform 0.65s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.65s ease-out'
        el.style.opacity = '0'
        el.style.transform = `translate3d(${x + offsetX * 1.6}px, ${y + offsetY + driftY}px, 0) scale(0.15) rotate(75deg)`
      })
    }

    const onMouseMove = (e) => {
      targetX = e.clientX
      targetY = e.clientY

      if (!visible && auraRef.current) {
        visible = true
        currentX = targetX
        currentY = targetY
        auraRef.current.classList.add('visible')
      }

      const now = performance.now()
      const dist = Math.hypot(targetX - lastSparkleX, targetY - lastSparkleY)
      if (now - lastSparkleTime > 42 && dist > 8) {
        lastSparkleTime = now
        lastSparkleX = targetX
        lastSparkleY = targetY
        spawnSparkle(targetX, targetY)
      }
    }

    const onMouseOver = (e) => {
      if (!auraRef.current) return
      const interactive = e.target.closest('a, button, input, textarea, select, [role="button"]')
      if (interactive) {
        auraRef.current.classList.add('hovering')
      } else {
        auraRef.current.classList.remove('hovering')
      }
    }

    const onMouseLeave = () => {
      visible = false
      if (auraRef.current) auraRef.current.classList.remove('visible')
    }

    const animate = () => {
      currentX += (targetX - currentX) * 0.22
      currentY += (targetY - currentY) * 0.22
      if (auraRef.current) {
        auraRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`
      }
      rafId = requestAnimationFrame(animate)
    }

    document.addEventListener('mousemove', onMouseMove, { passive: true })
    document.addEventListener('mouseover', onMouseOver, { passive: true })
    document.addEventListener('mouseleave', onMouseLeave, { passive: true })
    rafId = requestAnimationFrame(animate)

    return () => {
      document.removeEventListener('mousemove', onMouseMove)
      document.removeEventListener('mouseover', onMouseOver)
      document.removeEventListener('mouseleave', onMouseLeave)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <>
      <style>{css}</style>
      <div className="ghibli-cursor-layer" aria-hidden="true">
        <div ref={auraRef} className="ghibli-cursor-aura">✦</div>
        {Array.from({ length: SPARKLE_COUNT }).map((_, i) => (
          <svg
            key={i}
            ref={(el) => { sparkleRefs.current[i] = el }}
            className="ghibli-sparkle"
            viewBox="0 0 16 16"
            fill="none"
          >
            <path
              d="M8 0L9.8 6.2L16 8L9.8 9.8L8 16L6.2 9.8L0 8L6.2 6.2L8 0Z"
              fill={i % 2 === 0 ? '#F5C754' : '#9ED182'}
            />
          </svg>
        ))}
      </div>
    </>
  )
}
