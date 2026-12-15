import { useEffect, useRef } from 'react'
import { useTheme } from '../context/ThemeContext'

export default function AmbientParticles({ mode = 'day' }) {
  const canvasRef = useRef(null)
  const { isDark } = useTheme()

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let rafId = null
    let width = (canvas.width = window.innerWidth)
    let height = (canvas.height = window.innerHeight)

    const isMobile = width < 768
    const lowPower = typeof navigator !== 'undefined' && navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4
    const effectiveMode = isDark ? 'night' : mode

    const count =
      effectiveMode === 'night'
        ? isMobile || lowPower
          ? 13
          : 26
        : isMobile || lowPower
          ? 10
          : 20

    const createParticle = (initial = false) => {
      if (effectiveMode === 'night') {
        const isLime = Math.random() > 0.24
        return {
          kind: 'firefly',
          x: Math.random() * width,
          y: initial ? Math.random() * height : height * (0.35 + Math.random() * 0.68),
          vx: (Math.random() - 0.5) * 0.36,
          vy: -(0.12 + Math.random() * 0.32),
          size: 2.1 + Math.random() * 2.8,
          phase: Math.random() * Math.PI * 2,
          wanderPhase: Math.random() * Math.PI * 2,
          pulseSpeed: 0.016 + Math.random() * 0.024,
          hue: isLime ? '208, 247, 114' : '252, 214, 112',
          core: isLime ? '#F4FFD2' : '#FFF6DA',
        }
      }

      if (effectiveMode === 'sunset') {
        return {
          kind: 'firefly',
          x: Math.random() * width,
          y: initial ? Math.random() * height : height + 20,
          vx: (Math.random() - 0.5) * 0.38,
          vy: -(0.22 + Math.random() * 0.42),
          size: 2.2 + Math.random() * 3.1,
          phase: Math.random() * Math.PI * 2,
          wanderPhase: Math.random() * Math.PI * 2,
          pulseSpeed: 0.018 + Math.random() * 0.022,
          hue: Math.random() > 0.3 ? '255, 224, 130' : '255, 185, 142',
          core: '#FFF9E2',
        }
      }

      const roll = Math.random()
      const kind = roll < 0.45 ? 'leaf' : roll < 0.75 ? 'petal' : 'mote'
      return {
        kind,
        x: Math.random() * width,
        y: initial ? Math.random() * height : -24,
        vx: 0.25 + Math.random() * 0.45,
        vy: kind === 'mote' ? -0.18 - Math.random() * 0.2 : 0.35 + Math.random() * 0.55,
        size: kind === 'mote' ? 2 + Math.random() * 2.2 : 5.5 + Math.random() * 4.8,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.018,
        swayPhase: Math.random() * Math.PI * 2,
        swaySpeed: 0.012 + Math.random() * 0.014,
        opacity: kind === 'mote' ? 0.5 : 0.44 + Math.random() * 0.24,
      }
    }

    const particles = Array.from({ length: count }, () => createParticle(true))
    const burstParticles = []

    const drawLeaf = (p, alphaOverride) => {
      ctx.save()
      ctx.translate(p.x, p.y)
      ctx.rotate(p.angle)
      ctx.globalAlpha = alphaOverride ?? p.opacity
      ctx.fillStyle = p.color || (p.kind === 'leaf' ? '#85BC6E' : '#F8C7B8')
      ctx.beginPath()
      ctx.moveTo(0, -p.size)
      ctx.quadraticCurveTo(p.size * 0.85, 0, 0, p.size)
      ctx.quadraticCurveTo(-p.size * 0.85, 0, 0, -p.size)
      ctx.fill()
      ctx.restore()
    }

    const drawFirefly = (p, alpha) => {
      const radius = p.size * 3.8
      const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, radius)
      grad.addColorStop(0, `rgba(${p.hue}, ${alpha})`)
      grad.addColorStop(0.38, `rgba(${p.hue}, ${alpha * 0.42})`)
      grad.addColorStop(1, `rgba(${p.hue}, 0)`)

      ctx.fillStyle = grad
      ctx.beginPath()
      ctx.arc(p.x, p.y, radius, 0, Math.PI * 2)
      ctx.fill()

      ctx.save()
      ctx.globalAlpha = Math.min(1, alpha * 1.15)
      ctx.fillStyle = p.core
      ctx.beginPath()
      ctx.arc(p.x, p.y, Math.max(1.1, p.size * 0.48), 0, Math.PI * 2)
      ctx.fill()
      ctx.restore()
    }

    // Easter Egg #1: Windmill Gust -> Burst of Fluttering Blossom Petals & Leaves
    const handleGust = (e) => {
      if (reducedMotion) return
      const originX = e.detail?.x ?? width * 0.82
      const originY = e.detail?.y ?? height * 0.65
      const palette = isDark
        ? ['#C5F2A4', '#FCE694', '#C8E4FF', '#F8C7B8']
        : ['#93C978', '#F9C4B4', '#FCE28B', '#FFFDF5']

      for (let i = 0; i < 22; i++) {
        burstParticles.push({
          burstType: 'petal',
          x: originX + (Math.random() - 0.5) * 34,
          y: originY + (Math.random() - 0.5) * 34,
          vx: -(2.4 + Math.random() * 4.4),
          vy: -(1.6 + Math.random() * 2.8) + Math.random() * 1.4,
          size: 5 + Math.random() * 5.5,
          angle: Math.random() * Math.PI * 2,
          spin: (Math.random() - 0.5) * 0.14,
          sway: Math.random() * Math.PI * 2,
          life: 0,
          maxLife: 115 + Math.floor(Math.random() * 45),
          color: palette[i % palette.length],
        })
      }
    }

    // Easter Egg #2: Lantern Tap -> Swarm of Glowing Bioluminescent Fireflies
    const handleLanternBurst = (e) => {
      if (reducedMotion) return
      const originX = e.detail?.x ?? width * 0.22
      const originY = e.detail?.y ?? height * 0.72

      for (let i = 0; i < 18; i++) {
        const angle = Math.random() * Math.PI * 2
        const speed = 0.8 + Math.random() * 2.1
        const isLime = i % 3 !== 0
        burstParticles.push({
          burstType: 'firefly',
          x: originX + (Math.random() - 0.5) * 16,
          y: originY + (Math.random() - 0.5) * 16,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 1.15,
          size: 2.3 + Math.random() * 2.6,
          phase: Math.random() * Math.PI * 2,
          life: 0,
          maxLife: 130 + Math.floor(Math.random() * 55),
          hue: isLime ? '208, 247, 114' : '255, 212, 102',
          core: isLime ? '#F7FFE0' : '#FFF8DF',
        })
      }
    }

    if (reducedMotion) {
      ctx.clearRect(0, 0, width, height)
      if (effectiveMode === 'night') {
        for (let i = 0; i < Math.min(10, particles.length); i++) {
          drawFirefly(particles[i], 0.55)
        }
      }
      return
    }

    const render = () => {
      if (document.hidden) {
        rafId = null
        return
      }

      ctx.clearRect(0, 0, width, height)

      // Ambient background particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]

        if (p.kind === 'firefly') {
          p.phase += p.pulseSpeed
          p.wanderPhase += 0.011
          p.x += p.vx + Math.sin(p.wanderPhase) * 0.42
          p.y += p.vy + Math.cos(p.wanderPhase * 0.8) * 0.16

          const alpha = 0.18 + ((Math.sin(p.phase) + 1) / 2) * 0.74
          drawFirefly(p, alpha)

          if (p.y < -28 || p.x < -36 || p.x > width + 36) {
            particles[i] = createParticle(false)
          }
        } else if (p.kind === 'mote') {
          p.swayPhase += p.swaySpeed
          p.x += Math.sin(p.swayPhase) * 0.28
          p.y += p.vy
          const alpha = 0.25 + ((Math.sin(p.swayPhase) + 1) / 2) * 0.42

          ctx.fillStyle = `rgba(249, 220, 132, ${alpha})`
          ctx.beginPath()
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
          ctx.fill()

          if (p.y < -15) {
            p.y = height + 15
            p.x = Math.random() * width
          }
        } else {
          p.swayPhase += p.swaySpeed
          p.x += p.vx + Math.sin(p.swayPhase) * 0.55
          p.y += p.vy
          p.angle += p.spin

          drawLeaf(p)

          if (p.y > height + 28 || p.x > width + 28) {
            particles[i] = createParticle(false)
            particles[i].x = Math.random() * width * 0.85
          }
        }
      }

      // Interactive Easter Egg burst particles
      for (let j = burstParticles.length - 1; j >= 0; j--) {
        const bp = burstParticles[j]
        bp.life += 1
        const progress = bp.life / bp.maxLife
        const fade = progress < 0.7 ? 1 : 1 - (progress - 0.7) / 0.3

        if (bp.burstType === 'petal') {
          bp.sway += 0.06
          bp.vx *= 0.992
          bp.vy += 0.022
          bp.x += bp.vx + Math.sin(bp.sway) * 0.7
          bp.y += bp.vy
          bp.angle += bp.spin
          drawLeaf(bp, Math.max(0, fade * 0.92))
        } else {
          bp.phase += 0.08
          bp.vx *= 0.985
          bp.vy = bp.vy * 0.985 - 0.015
          bp.x += bp.vx + Math.sin(bp.phase * 0.6) * 0.55
          bp.y += bp.vy
          const pulse = 0.45 + ((Math.sin(bp.phase) + 1) / 2) * 0.55
          drawFirefly(bp, Math.max(0, fade * pulse))
        }

        if (bp.life >= bp.maxLife) {
          burstParticles.splice(j, 1)
        }
      }

      rafId = requestAnimationFrame(render)
    }

    const handleResize = () => {
      width = canvas.width = window.innerWidth
      height = canvas.height = window.innerHeight
    }

    const handleVisibility = () => {
      if (document.hidden) {
        if (rafId) {
          cancelAnimationFrame(rafId)
          rafId = null
        }
      } else if (!rafId) {
        rafId = requestAnimationFrame(render)
      }
    }

    window.addEventListener('resize', handleResize, { passive: true })
    window.addEventListener('ghibli:gust', handleGust)
    window.addEventListener('ghibli:lantern-burst', handleLanternBurst)
    document.addEventListener('visibilitychange', handleVisibility)
    rafId = requestAnimationFrame(render)

    return () => {
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('ghibli:gust', handleGust)
      window.removeEventListener('ghibli:lantern-burst', handleLanternBurst)
      document.removeEventListener('visibilitychange', handleVisibility)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [mode, isDark])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 4,
      }}
    />
  )
}
