import { useRef, useCallback } from 'react'
import { useReducedMotion } from 'framer-motion'

export default function TiltCard({
  children,
  className = '',
  style = {},
  maxTilt = 6.5,
  baseRotate = 0,
  as: Component = 'div',
  onClick,
  ...rest
}) {
  const cardRef = useRef(null)
  const glareRef = useRef(null)
  const rafRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()

  const handleMouseMove = useCallback(
    (e) => {
      if (shouldReduceMotion) return
      if (typeof window !== 'undefined' && window.matchMedia?.('(pointer: coarse)').matches) return

      const el = cardRef.current
      if (!el) return

      const rect = el.getBoundingClientRect()
      const px = (e.clientX - rect.left) / rect.width
      const py = (e.clientY - rect.top) / rect.height

      const rotateY = (px - 0.5) * (maxTilt * 2)
      const rotateX = (0.5 - py) * (maxTilt * 2)

      if (rafRef.current) cancelAnimationFrame(rafRef.current)
      rafRef.current = requestAnimationFrame(() => {
        if (!cardRef.current) return
        cardRef.current.style.transition = 'box-shadow 0.3s ease, border-color 0.3s ease'
        cardRef.current.style.transform = `perspective(980px) translateY(-6px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) rotateZ(${(baseRotate * 0.25).toFixed(2)}deg)`
        if (glareRef.current) {
          glareRef.current.style.opacity = '1'
          glareRef.current.style.background = `radial-gradient(circle at ${(px * 100).toFixed(1)}% ${(py * 100).toFixed(1)}%, rgba(255, 248, 220, 0.24) 0%, rgba(255, 248, 220, 0.06) 38%, transparent 70%)`
        }
      })
    },
    [shouldReduceMotion, maxTilt, baseRotate]
  )

  const handleMouseLeave = useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current)
    const el = cardRef.current
    if (!el) return
    el.style.transition = 'transform 0.5s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.38s ease, border-color 0.3s ease'
    el.style.transform = baseRotate ? `rotate(${baseRotate}deg)` : ''
    if (glareRef.current) {
      glareRef.current.style.opacity = '0'
    }
  }, [baseRotate])

  return (
    <Component
      ref={cardRef}
      className={className}
      style={{
        transform: baseRotate ? `rotate(${baseRotate}deg)` : undefined,
        transformStyle: 'preserve-3d',
        ...style,
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      {...rest}
    >
      <div
        ref={glareRef}
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: 'inherit',
          pointerEvents: 'none',
          opacity: 0,
          transition: 'opacity 0.35s ease',
          zIndex: 6,
        }}
      />
      {children}
    </Component>
  )
}
