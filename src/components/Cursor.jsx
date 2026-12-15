import { useEffect, useRef } from 'react'
import { useTheme } from '../context/ThemeContext'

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
    transition: width 0.25s ease, height 0.25s ease, margin 0.25s ease, background 0.35s ease, border-color 0.35s ease, box-shadow 0.35s ease, opacity 0.3s ease;
    will-change: transform;
    opacity: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 11px;
    color: rgba(214, 152, 34, 0.85);
  }

  /* Night Mode: Glowing Bioluminescent Firefly Cursor */
  html[data-theme="dark"] .ghibli-cursor-aura {
    width: 26px;
    height: 26px;
    margin-left: -13px;
    margin-top: -13px;
    background: radial-gradient(circle, rgba(244, 255, 196, 0.92) 0%, rgba(210, 248, 114, 0.48) 38%, rgba(210, 248, 114, 0) 76%);
    border: 1px solid rgba(220, 252, 132, 0.55);
    box-shadow: 0 0 18px 3px rgba(210, 248, 114, 0.48);
    color: transparent;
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

  html[data-theme="dark"] .ghibli-cursor-aura.hovering {
    width: 42px;
    height: 42px;
    margin-left: -21px;
    margin-top: -21px;
    background: radial-gradient(circle, rgba(255, 236, 162, 0.78) 0%, rgba(214, 248, 118, 0.32) 52%, transparent 78%);
    border-color: rgba(252, 214, 116, 0.72);
    box-shadow: 0 0 26px 5px rgba(248, 204, 102, 0.46);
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
  const { isDark } = useTheme()
  const isDarkRef = useRef(isDark)
  isDarkRef.current = isDark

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
      // Fireflies float gently upward at night; daytime petals/stars drift downward
      const driftY = isDarkRef.current ? -(12 + Math.random() * 16) : 12 + Math.random() * 14
      const scale = 0.65 + Math.random() * 0.65

      el.style.transition = 'none'
      el.style.opacity = '0.94'
      el.style.transform = `translate3d(${x + offsetX}px, ${y + offsetY}px, 0) scale(${scale}) rotate(0deg)`

      requestAnimationFrame(() => {
        if (!el) return
        el.style.transition = 'transform 0.72s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.72s ease-out'
        el.style.opacity = '0'
        el.style.transform = `translate3d(${x + offsetX * 1.7}px, ${y + offsetY + driftY}px, 0) scale(0.15) rotate(65deg)`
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
      if (document.hidden) {
        rafId = null
        return
      }
      currentX += (targetX - currentX) * 0.22
      currentY += (targetY - currentY) * 0.22
      if (auraRef.current) {
        auraRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`
      }
      rafId = requestAnimationFrame(animate)
    }

    const onVisibility = () => {
      if (document.hidden) {
        if (rafId) {
          cancelAnimationFrame(rafId)
          rafId = null
        }
      } else if (!rafId) {
        rafId = requestAnimationFrame(animate)
      }
    }

    document.addEventListener('mousemove', onMouseMove, { passive: true })
    document.addEventListener('mouseover', onMouseOver, { passive: true })
    document.addEventListener('mouseleave', onMouseLeave, { passive: true })
    document.addEventListener('visibilitychange', onVisibility)
    rafId = requestAnimationFrame(animate)

    return () => {
      document.removeEventListener('mousemove', onMouseMove)
      document.removeEventListener('mouseover', onMouseOver)
      document.removeEventListener('mouseleave', onMouseLeave)
      document.removeEventListener('visibilitychange', onVisibility)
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
            {isDark ? (
              <>
                <circle cx="8" cy="8" r="6.5" fill={i % 3 === 0 ? '#FFE28A' : '#D8F77C'} opacity="0.38" />
                <circle cx="8" cy="8" r="3" fill="#F8FFE2" />
              </>
            ) : (
              <path
                d="M8 0L9.8 6.2L16 8L9.8 9.8L8 16L6.2 9.8L0 8L6.2 6.2L8 0Z"
                fill={i % 2 === 0 ? '#F5C754' : '#9ED182'}
              />
            )}
          </svg>
        ))}
      </div>
    </>
  )
}
