import { useEffect, useRef, useId, useState } from 'react'
import { AnimatePresence, motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { useTheme } from '../context/ThemeContext'

export function WatercolorCloud({ className = '', style = {}, tint = 'day', scale = 1 }) {
  const isNight = tint === 'night'
  const isSunset = tint === 'sunset'

  const fillShadow = isNight ? '#1E2547' : isSunset ? '#F3B391' : '#D4EAF4'
  const fillWarm = isNight ? '#2F3660' : isSunset ? '#F8CE9F' : '#FDF6E7'
  const fillMain = isNight ? '#444C7A' : isSunset ? '#FFF1E0' : '#FFFFFF'
  const rimStroke = isNight ? '#DCE7FF' : 'none'

  return (
    <svg
      viewBox="0 0 320 130"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ transform: `scale(${scale})`, ...style }}
      aria-hidden="true"
    >
      <path
        d="M36 104C20 104 10 94 12 81C14 69 26 62 39 63C44 45 62 33 83 36C96 18 122 10 147 17C168 23 183 38 189 54C203 47 222 50 232 62C247 59 264 66 270 79C286 80 299 89 298 100C297 110 284 114 265 114H48C43 114 39 109 36 104Z"
        fill={fillShadow}
        opacity={isNight ? '0.56' : '0.65'}
        style={{ transition: 'fill 1s ease, opacity 1s ease' }}
      />
      <path
        d="M44 98C28 98 18 89 20 76C22 65 33 58 46 59C51 41 69 29 90 33C104 14 130 7 154 15C175 21 188 37 194 52C208 45 226 48 236 60C250 58 266 65 271 77C284 78 294 86 293 95C292 103 281 107 264 107H54C49 107 46 103 44 98Z"
        fill={fillWarm}
        opacity={isNight ? '0.66' : '0.9'}
        style={{ transition: 'fill 1s ease, opacity 1s ease' }}
      />
      <path
        d="M52 91C37 91 27 83 29 72C31 61 42 55 54 56C59 39 76 28 96 32C110 14 134 8 157 15C177 21 189 36 195 50C208 44 224 47 233 58C247 56 261 63 265 74C276 75 284 82 283 89C282 95 272 98 256 98H62C57 98 54 95 52 91Z"
        fill={fillMain}
        opacity={isNight ? '0.52' : '0.94'}
        stroke={rimStroke}
        strokeWidth={isNight ? '1.3' : '0'}
        strokeOpacity={isNight ? '0.48' : '0'}
        style={{ transition: 'fill 1s ease, opacity 1s ease, stroke-opacity 1s ease' }}
      />
    </svg>
  )
}

function StarrySkyCanvas({ active }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    if (!active) return
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let rafId = null
    let width = (canvas.width = window.innerWidth)
    let height = (canvas.height = 760)

    const isMobile = width < 768
    const lowPower = typeof navigator !== 'undefined' && navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4
    const starCount = isMobile ? 88 : lowPower ? 130 : 195

    const starPalette = ['255, 249, 232', '212, 230, 255', '255, 232, 174', '232, 220, 255']

    const stars = Array.from({ length: starCount }, () => {
      const yFactor = Math.pow(Math.random(), 1.25)
      const radius = Math.random() < 0.12 ? 1.55 + Math.random() * 0.75 : 0.55 + Math.random() * 1.05
      return {
        x: Math.random() * width,
        y: yFactor * (height * 0.88),
        r: radius,
        baseAlpha: 0.32 + Math.random() * 0.62,
        phase: Math.random() * Math.PI * 2,
        speed: 0.01 + Math.random() * 0.026,
        rgb: starPalette[Math.floor(Math.random() * starPalette.length)],
        gleam: radius > 1.72,
      }
    })

    let shootingStar = null
    let nextShootingTime = performance.now() + 4200 + Math.random() * 6500

    const spawnShootingStar = () => {
      const startX = width * (0.18 + Math.random() * 0.64)
      const startY = 40 + Math.random() * 180
      const angle = (22 + Math.random() * 20) * (Math.PI / 180)
      const dir = Math.random() > 0.35 ? 1 : -1
      const speed = 9 + Math.random() * 4.5
      shootingStar = {
        x: startX,
        y: startY,
        vx: Math.cos(angle) * speed * dir,
        vy: Math.sin(angle) * speed,
        life: 0,
        maxLife: 46 + Math.floor(Math.random() * 18),
        tailLen: 68 + Math.random() * 38,
      }
    }

    const drawFrame = (animateTwinkle, now = 0) => {
      ctx.clearRect(0, 0, width, height)

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i]
        if (animateTwinkle) {
          s.phase += s.speed
        }
        const twinkle = animateTwinkle ? 0.52 + ((Math.sin(s.phase) + 1) / 2) * 0.48 : 0.85
        const alpha = s.baseAlpha * twinkle

        ctx.fillStyle = `rgba(${s.rgb}, ${alpha})`
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
        ctx.fill()

        if (s.gleam) {
          ctx.strokeStyle = `rgba(${s.rgb}, ${alpha * 0.45})`
          ctx.lineWidth = 0.8
          ctx.beginPath()
          ctx.moveTo(s.x - s.r * 2.6, s.y)
          ctx.lineTo(s.x + s.r * 2.6, s.y)
          ctx.moveTo(s.x, s.y - s.r * 2.6)
          ctx.lineTo(s.x, s.y + s.r * 2.6)
          ctx.stroke()
        }
      }

      if (animateTwinkle) {
        if (!shootingStar && now >= nextShootingTime) {
          spawnShootingStar()
        }

        if (shootingStar) {
          const st = shootingStar
          st.x += st.vx
          st.y += st.vy
          st.life += 1

          const progress = st.life / st.maxLife
          const fade = progress < 0.25 ? progress / 0.25 : 1 - (progress - 0.25) / 0.75
          const norm = Math.hypot(st.vx, st.vy) || 1
          const tailX = st.x - (st.vx / norm) * st.tailLen
          const tailY = st.y - (st.vy / norm) * st.tailLen

          const grad = ctx.createLinearGradient(st.x, st.y, tailX, tailY)
          grad.addColorStop(0, `rgba(255, 250, 224, ${0.92 * fade})`)
          grad.addColorStop(0.35, `rgba(214, 234, 255, ${0.48 * fade})`)
          grad.addColorStop(1, 'rgba(214, 234, 255, 0)')

          ctx.strokeStyle = grad
          ctx.lineWidth = 1.9
          ctx.lineCap = 'round'
          ctx.beginPath()
          ctx.moveTo(st.x, st.y)
          ctx.lineTo(tailX, tailY)
          ctx.stroke()

          ctx.fillStyle = `rgba(255, 252, 235, ${0.95 * fade})`
          ctx.beginPath()
          ctx.arc(st.x, st.y, 1.8, 0, Math.PI * 2)
          ctx.fill()

          if (st.life >= st.maxLife) {
            shootingStar = null
            nextShootingTime = now + 7000 + Math.random() * 7500
          }
        }
      }
    }

    if (reducedMotion) {
      drawFrame(false)
      return
    }

    const loop = (now) => {
      if (document.hidden) {
        rafId = null
        return
      }
      drawFrame(true, now)
      rafId = requestAnimationFrame(loop)
    }

    const handleResize = () => {
      const prevW = width || 1
      width = canvas.width = window.innerWidth
      canvas.height = height
      const ratio = width / prevW
      for (let i = 0; i < stars.length; i++) {
        stars[i].x *= ratio
      }
    }

    const handleVisibility = () => {
      if (document.hidden) {
        if (rafId) {
          cancelAnimationFrame(rafId)
          rafId = null
        }
      } else if (!rafId) {
        rafId = requestAnimationFrame(loop)
      }
    }

    window.addEventListener('resize', handleResize, { passive: true })
    document.addEventListener('visibilitychange', handleVisibility)
    rafId = requestAnimationFrame(loop)

    return () => {
      window.removeEventListener('resize', handleResize)
      document.removeEventListener('visibilitychange', handleVisibility)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [active])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '760px',
        opacity: active ? 1 : 0,
        transition: 'opacity 1.1s ease',
        pointerEvents: 'none',
      }}
    />
  )
}

export function GhibliMoon({ size = 112 }) {
  const uid = useId().replace(/:/g, '')
  const moonGradId = `ghibliMoonSurface-${uid}`
  return (
    <div
      style={{
        position: 'relative',
        width: size,
        height: size,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: '-72%',
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(254, 245, 205, 0.34) 0%, rgba(196, 214, 255, 0.16) 44%, rgba(154, 174, 240, 0.04) 68%, transparent 80%)',
          pointerEvents: 'none',
        }}
      />
      <svg
        width={size}
        height={size}
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          filter: 'drop-shadow(0 0 24px rgba(253, 240, 186, 0.55))',
        }}
      >
        <defs>
          <radialGradient id={moonGradId} cx="38%" cy="34%" r="68%">
            <stop offset="0%" stopColor="#FFFDF0" />
            <stop offset="58%" stopColor="#F8EECA" />
            <stop offset="100%" stopColor="#E6D7AC" />
          </radialGradient>
        </defs>
        <circle cx="60" cy="60" r="50" fill={`url(#${moonGradId})`} />
        <ellipse cx="45" cy="44" rx="13" ry="10" transform="rotate(-18 45 44)" fill="#DFD2AB" opacity="0.52" />
        <ellipse cx="73" cy="52" rx="16" ry="12" transform="rotate(22 73 52)" fill="#D9CBA2" opacity="0.44" />
        <circle cx="54" cy="74" r="11" fill="#DFD2AB" opacity="0.42" />
        <circle cx="77" cy="76" r="6.5" fill="#D5C69C" opacity="0.46" />
        <circle cx="36" cy="66" r="5.5" fill="#DDD0A8" opacity="0.4" />
        <circle cx="63" cy="33" r="4.5" fill="#E2D5AF" opacity="0.45" />
        <path
          d="M24 37A48 48 0 0 1 88 21"
          stroke="#FFFFFF"
          strokeWidth="2.2"
          strokeLinecap="round"
          opacity="0.7"
        />
      </svg>
    </div>
  )
}

export function SkyBackground({ variant = 'day' }) {
  const { isDark } = useTheme()
  const shouldReduceMotion = useReducedMotion()
  const { scrollY } = useScroll()

  const ySlow = useTransform(scrollY, [0, 1200], [0, shouldReduceMotion ? 0 : -65])
  const yMid = useTransform(scrollY, [0, 1200], [0, shouldReduceMotion ? 0 : -120])
  const yFast = useTransform(scrollY, [0, 1200], [0, shouldReduceMotion ? 0 : -180])

  const isSunset = variant === 'sunset'
  const paintingUrl = isSunset ? '/illustrations/sunset-valley.jpg' : '/illustrations/meadow-hero.jpg'
  const cloudTint = isDark ? 'night' : variant

  const celestialTransition = shouldReduceMotion
    ? { duration: 0 }
    : { duration: 1.08, ease: [0.22, 1, 0.36, 1] }

  return (
    <div
      className="ghibli-sky-backdrop"
      aria-hidden="true"
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: '920px',
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    >
      {/* DAY / SUNSET WATERCOLOR SKY LAYER — Vivid Hand-Painted Pinterest Scenery + Smart Readability Veil */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: isDark ? 0 : 1,
          transition: shouldReduceMotion ? 'none' : 'opacity 1.05s cubic-bezier(0.22, 1, 0.36, 1)',
          background: isSunset
            ? 'linear-gradient(180deg, #E28E75 0%, #F4BC93 38%, #FBE2BA 70%, var(--canvas-cream) 100%)'
            : 'linear-gradient(180deg, #74BBE0 0%, #BCE2F3 40%, #EBF6FA 72%, var(--canvas-cream) 100%)',
        }}
      >
        {/* Crisp Hand-Painted Pinterest Gouache Landscape (No washing-out multiply blend!) */}
        <motion.div
          style={{
            position: 'absolute',
            inset: '-30px 0 0 0',
            y: ySlow,
            backgroundImage: `url(${paintingUrl})`,
            backgroundSize: 'cover',
            backgroundPosition: isSunset ? 'center 42%' : 'center 28%',
            opacity: isSunset ? 0.78 : 0.72,
            WebkitMaskImage: 'linear-gradient(180deg, rgba(0,0,0,0.98) 0%, rgba(0,0,0,0.84) 54%, rgba(0,0,0,0.22) 82%, transparent 98%)',
            maskImage: 'linear-gradient(180deg, rgba(0,0,0,0.98) 0%, rgba(0,0,0,0.84) 54%, rgba(0,0,0,0.22) 82%, transparent 98%)',
          }}
        />
        {/* Soft Left-Column Text Readability Veil so Hero Typography Stays WCAG AAA While Right Sky Pops */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: isSunset
              ? 'linear-gradient(96deg, rgba(251, 238, 218, 0.88) 0%, rgba(251, 238, 218, 0.64) 46%, rgba(251, 238, 218, 0.16) 80%, rgba(251, 238, 218, 0.04) 100%)'
              : 'linear-gradient(96deg, rgba(246, 248, 242, 0.86) 0%, rgba(248, 246, 236, 0.62) 45%, rgba(250, 244, 228, 0.14) 78%, rgba(250, 244, 228, 0.04) 100%)',
          }}
        />
      </div>

      {/* NIGHT INDIGO-VIOLET WATERCOLOR SKY LAYER + MOONLIT PINTEREST SCENERY */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: isDark ? 1 : 0,
          transition: shouldReduceMotion ? 'none' : 'opacity 1.05s cubic-bezier(0.22, 1, 0.36, 1)',
          background: isSunset
            ? 'linear-gradient(180deg, #0D1328 0%, #1C2348 34%, #372E58 62%, #593E58 80%, var(--canvas-cream) 100%)'
            : 'linear-gradient(180deg, #0B1124 0%, #172144 32%, #2B2E59 58%, #45395A 78%, var(--canvas-cream) 100%)',
        }}
      >
        <motion.div
          style={{
            position: 'absolute',
            inset: '-30px 0 0 0',
            y: ySlow,
            backgroundImage: `url(${paintingUrl})`,
            backgroundSize: 'cover',
            backgroundPosition: isSunset ? 'center 42%' : 'center 28%',
            opacity: 0.3,
            filter: 'saturate(0.65) hue-rotate(185deg) brightness(0.55) contrast(1.08)',
            WebkitMaskImage: 'linear-gradient(180deg, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.5) 56%, transparent 94%)',
            maskImage: 'linear-gradient(180deg, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.5) 56%, transparent 94%)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(96deg, rgba(16, 22, 44, 0.78) 0%, rgba(20, 28, 52, 0.5) 48%, rgba(16, 22, 44, 0.16) 100%)',
          }}
        />
      </div>

      {/* Twinkling Hundreds of Stars & Occasional Shooting Star */}
      <StarrySkyCanvas active={isDark} />

      {/* CELESTIAL SUN */}
      <motion.div
        initial={false}
        animate={
          isDark
            ? { y: 220, x: -54, scale: 0.72, opacity: 0 }
            : { y: 0, x: 0, scale: 1, opacity: 1 }
        }
        transition={celestialTransition}
        style={{
          position: 'absolute',
          top: isSunset ? '120px' : '48px',
          right: isSunset ? '18%' : '12%',
          width: isSunset ? '380px' : '290px',
          height: isSunset ? '380px' : '290px',
          borderRadius: '50%',
          background: isSunset
            ? 'radial-gradient(circle, rgba(255, 240, 188, 0.72) 0%, rgba(248, 179, 130, 0.28) 48%, transparent 74%)'
            : 'radial-gradient(circle, rgba(255, 250, 218, 0.78) 0%, rgba(253, 234, 162, 0.24) 50%, transparent 74%)',
        }}
      />

      {/* CELESTIAL FULL MOON */}
      <motion.div
        initial={false}
        animate={
          isDark
            ? { y: 0, x: 0, scale: 1, opacity: 1 }
            : { y: 220, x: 42, scale: 0.75, opacity: 0 }
        }
        transition={celestialTransition}
        style={{
          position: 'absolute',
          top: '76px',
          right: '11%',
          y: ySlow,
        }}
      >
        <div style={{ animation: 'moon-traverse 90s ease-in-out infinite' }}>
          <GhibliMoon size={114} />
        </div>
      </motion.div>

      {/* Parallax Cloud Layer 1 */}
      <motion.div
        style={{
          position: 'absolute',
          top: '76px',
          left: '4%',
          width: '260px',
          opacity: isDark ? 0.7 : 0.74,
          y: ySlow,
        }}
      >
        <div style={{ animation: 'cloud-drift 22s ease-in-out infinite' }}>
          <WatercolorCloud tint={cloudTint} />
        </div>
      </motion.div>

      {/* Parallax Cloud Layer 2 */}
      <motion.div
        style={{
          position: 'absolute',
          top: '132px',
          right: '4%',
          width: '320px',
          opacity: isDark ? 0.66 : 0.78,
          y: yMid,
        }}
      >
        <div style={{ animation: 'cloud-drift 27s ease-in-out infinite reverse' }}>
          <WatercolorCloud tint={cloudTint} />
        </div>
      </motion.div>

      {/* Parallax Cloud Layer 3 */}
      <motion.div
        style={{
          position: 'absolute',
          top: '252px',
          left: '42%',
          width: '220px',
          opacity: isDark ? 0.45 : 0.48,
          y: yFast,
        }}
      >
        <div style={{ animation: 'cloud-drift 24s ease-in-out infinite 2s' }}>
          <WatercolorCloud tint={cloudTint} />
        </div>
      </motion.div>
    </div>
  )
}

export function MeadowHorizon({ variant = 'day', showWindmill = true, fadeToCanvas = false }) {
  const ref = useRef(null)
  const windmillRef = useRef(null)
  const lanternRef = useRef(null)
  const [gusting, setGusting] = useState(false)
  const [lanternLit, setLanternLit] = useState(false)

  const uid = useId().replace(/:/g, '')
  const lakeGradId = `ghibliLakeWater-${uid}`
  const cottageGlowId = `cottageNightGlow-${uid}`
  const lanternHaloId = `meadowLanternHalo-${uid}`
  const { isDark } = useTheme()
  const shouldReduceMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const backHillY = useTransform(scrollYProgress, [0, 1], [shouldReduceMotion ? 0 : 18, shouldReduceMotion ? 0 : -18])
  const midHillY = useTransform(scrollYProgress, [0, 1], [shouldReduceMotion ? 0 : 28, shouldReduceMotion ? 0 : -24])

  const triggerWindmillGust = () => {
    setGusting(true)
    if (windmillRef.current) {
      const rect = windmillRef.current.getBoundingClientRect()
      window.dispatchEvent(
        new CustomEvent('ghibli:gust', {
          detail: { x: rect.left + rect.width * 0.35, y: rect.top + rect.height * 0.45 },
        })
      )
    }
    setTimeout(() => setGusting(false), 2400)
  }

  const triggerLanternFireflies = () => {
    setLanternLit(true)
    if (lanternRef.current) {
      const rect = lanternRef.current.getBoundingClientRect()
      window.dispatchEvent(
        new CustomEvent('ghibli:lantern-burst', {
          detail: { x: rect.left + rect.width * 0.65, y: rect.top + rect.height * 0.36 },
        })
      )
    }
    setTimeout(() => setLanternLit(false), 2200)
  }

  const isSunset = variant === 'sunset'

  const hillBack = isDark ? '#21364B' : isSunset ? '#7D8C6D' : '#A9D18E'
  const hillMid = isDark ? '#182A3D' : isSunset ? '#526D53' : '#79B469'
  const hillFront = isDark ? '#122130' : isSunset ? '#354F3E' : '#558E4F'

  const cottageWall = isDark ? '#7B859D' : isSunset ? '#F3DEC0' : '#FAF0DC'
  const cottageTower = isDark ? '#6D768E' : '#EAD7B7'
  const cottageRoof = isDark ? '#5A3A48' : isSunset ? '#A95545' : '#C96A50'
  const cottageStroke = isDark ? '#2B2430' : '#6E5039'
  const windowFill = isDark ? '#FFE27A' : isSunset ? '#FFD97D' : '#FCE9A6'
  const bladeSailFill = isDark ? '#C8D6F0' : '#FFF8E8'

  const grassStrokeA = isDark ? '#3D707A' : isSunset ? '#8EB07D' : '#AEDB8F'
  const grassStrokeB = isDark ? '#548C94' : isSunset ? '#A2C28E' : '#C7E8AC'

  return (
    <div
      ref={ref}
      style={{
        position: 'relative',
        width: '100%',
        height: showWindmill ? '226px' : '150px',
        overflow: 'hidden',
        pointerEvents: 'none',
        marginTop: '-24px',
        zIndex: 3,
      }}
    >
      {/* Distant Rolling Hill + Moonlight Rim Light */}
      <motion.svg
        aria-hidden="true"
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', y: backHillY }}
        viewBox="0 0 1440 220"
        preserveAspectRatio="none"
      >
        <path
          d="M0 135C210 78 440 68 690 112C950 158 1190 92 1440 74V220H0V135Z"
          fill={hillBack}
          opacity={isDark ? '0.86' : '0.72'}
          style={{ transition: 'fill 1s ease, opacity 1s ease' }}
        />
        {isDark && (
          <path
            d="M0 135C210 78 440 68 690 112C950 158 1190 92 1440 74"
            fill="none"
            stroke="#A5CBE2"
            strokeWidth="2"
            opacity="0.36"
          />
        )}
      </motion.svg>

      {/* Midground Rolling Hill + Moonlit Cove Lake + Interactive Windmill Cottage */}
      <motion.div style={{ position: 'absolute', inset: 0, y: midHillY }}>
        <svg
          aria-hidden="true"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
          viewBox="0 0 1440 220"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id={lakeGradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={isDark ? '#1D3654' : isSunset ? '#D99B82' : '#96CEE4'} />
              <stop offset="100%" stopColor={isDark ? '#112238' : isSunset ? '#8C6B6E' : '#6BAEC9'} />
            </linearGradient>
          </defs>

          <path
            d="M0 156C260 118 510 165 790 124C1040 87 1255 96 1440 132V220H0V156Z"
            fill={hillMid}
            opacity={isDark ? '0.94' : '0.88'}
            style={{ transition: 'fill 1s ease' }}
          />
          {isDark && (
            <path
              d="M0 156C260 118 510 165 790 124C1040 87 1255 96 1440 132"
              fill="none"
              stroke="#B8DCF0"
              strokeWidth="2.2"
              opacity="0.44"
            />
          )}

          {/* Tranquil Valley Lake / Stream Reflecting Moon & Gentle Ripples */}
          <ellipse cx="470" cy="176" rx="195" ry="22" fill={`url(#${lakeGradId})`} opacity={isDark ? '0.92' : '0.68'} />
          {isDark ? (
            <g style={{ transformOrigin: '490px 175px', animation: 'lake-ripple 4.8s ease-in-out infinite' }}>
              <rect x="456" y="162" width="58" height="2.4" rx="1.2" fill="#FFF6D2" opacity="0.78" />
              <rect x="464" y="168" width="42" height="2.2" rx="1.1" fill="#FCE8A6" opacity="0.65" />
              <rect x="450" y="174" width="68" height="2" rx="1" fill="#DCE9FF" opacity="0.52" />
              <rect x="470" y="180" width="32" height="1.8" rx="0.9" fill="#FFF6D2" opacity="0.58" />
            </g>
          ) : (
            <g opacity="0.55">
              <rect x="435" y="168" width="44" height="2" rx="1" fill="#FFFDF7" />
              <rect x="485" y="174" width="34" height="1.8" rx="0.9" fill="#FFFDF7" />
            </g>
          )}
        </svg>

        {showWindmill && (
          <div
            ref={windmillRef}
            role="button"
            tabIndex={0}
            aria-label="Spin the meadow windmill"
            title="Click me for a meadow breeze! 🍃"
            onClick={triggerWindmillGust}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                triggerWindmillGust()
              }
            }}
            style={{
              position: 'absolute',
              right: '13%',
              bottom: '54px',
              width: '128px',
              height: '136px',
              pointerEvents: 'auto',
              cursor: 'pointer',
              outline: 'none',
            }}
          >
            {/* Floating Easter Egg Micro-Toast */}
            <AnimatePresence>
              {gusting && !shouldReduceMotion && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.85 }}
                  animate={{ opacity: 1, y: -12, scale: 1 }}
                  exit={{ opacity: 0, y: -24 }}
                  transition={{ duration: 0.35 }}
                  style={{
                    position: 'absolute',
                    top: '-10px',
                    left: '-14px',
                    padding: '3px 11px',
                    borderRadius: '999px',
                    background: 'var(--surface-paper-solid)',
                    border: '1px solid var(--border-paper-strong)',
                    boxShadow: 'var(--shadow-sticker)',
                    fontFamily: 'var(--font-hand)',
                    fontSize: '1rem',
                    fontWeight: 700,
                    color: 'var(--meadow-deep)',
                    whiteSpace: 'nowrap',
                    pointerEvents: 'none',
                  }}
                >
                  🍃 Meadow breeze!
                </motion.div>
              )}
            </AnimatePresence>

            <svg viewBox="0 0 128 134" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <radialGradient id={cottageGlowId} cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FFD970" stopOpacity="0.68" />
                  <stop offset="55%" stopColor="#F5A642" stopOpacity="0.24" />
                  <stop offset="100%" stopColor="#F5A642" stopOpacity="0" />
                </radialGradient>
              </defs>

              {isDark && <circle cx="64" cy="84" r="46" fill={`url(#${cottageGlowId})`} />}

              <circle cx="84" cy="36" r="4.5" fill={isDark ? '#B7C5E4' : '#FFFDF7'} opacity={isDark ? '0.32' : '0.55'} />
              <circle cx="89" cy="26" r="6" fill={isDark ? '#B7C5E4' : '#FFFDF7'} opacity={isDark ? '0.24' : '0.4'} />
              <circle cx="96" cy="16" r="7.5" fill={isDark ? '#B7C5E4' : '#FFFDF7'} opacity={isDark ? '0.16' : '0.25'} />

              <rect x="79" y="44" width="8" height="16" rx="2" fill={isDark ? '#69414A' : '#9E5A47'} />

              <path d="M40 72L64 50L88 72V106H40V72Z" fill={cottageWall} stroke={cottageStroke} strokeWidth="1.8" />
              <path d="M34 74L64 46L94 74" stroke={cottageRoof} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
              {isDark && <path d="M64 46L94 74" stroke="#C8DAEE" strokeWidth="1.3" strokeLinecap="round" opacity="0.5" />}

              <rect x="47" y="78" width="12" height="12" rx="2" fill={windowFill} stroke={cottageStroke} strokeWidth="1.4" />
              <path d="M53 78V90M47 84H59" stroke={isDark ? '#B37328' : '#6E5039'} strokeWidth="1.1" />
              <circle cx="64" cy="63" r="4.2" fill={windowFill} stroke={cottageStroke} strokeWidth="1.2" />

              <rect x="67" y="80" width="11" height="26" rx="3" fill={isDark ? '#573B2A' : '#8C5E3C'} stroke={cottageStroke} strokeWidth="1.5" />

              <g style={{ transformOrigin: '93px 75px', animation: 'lantern-sway 4.2s ease-in-out infinite' }}>
                <line x1="93" y1="74" x2="93" y2="80" stroke={cottageStroke} strokeWidth="1.2" />
                {isDark && <circle cx="93" cy="83" r="9" fill={`url(#${cottageGlowId})`} />}
                <ellipse cx="93" cy="83" rx="3.2" ry="4.2" fill={isDark ? '#FFE078' : '#F6B86B'} stroke={cottageStroke} strokeWidth="1" />
              </g>

              <path d="M24 106L30 56H44L50 106H24Z" fill={cottageTower} stroke={cottageStroke} strokeWidth="1.8" />
              <path d="M26 57L37 44L48 57H26Z" fill={cottageRoof} stroke={cottageStroke} strokeWidth="1.5" />
              <rect x="34.5" y="75" width="5" height="7" rx="2" fill={windowFill} opacity={isDark ? '0.95' : '0.7'} />

              {/* Rotating Wooden Windmill Blades — Spins Briskly When Clicked! */}
              <g
                style={{
                  transformOrigin: '37px 58px',
                  animation: `windmill-spin ${gusting ? '2.1s' : '18s'} linear infinite`,
                }}
              >
                <line x1="37" y1="20" x2="37" y2="96" stroke={isDark ? '#3E2E2A' : '#6E472B'} strokeWidth="2.4" strokeLinecap="round" />
                <line x1="-1" y1="58" x2="75" y2="58" stroke={isDark ? '#3E2E2A' : '#6E472B'} strokeWidth="2.4" strokeLinecap="round" />
                <rect x="38" y="22" width="7" height="26" rx="1.5" fill={bladeSailFill} fillOpacity={isDark ? '0.62' : '0.82'} stroke={isDark ? '#594741' : '#8C5E3C'} strokeWidth="1.2" />
                <rect x="29" y="68" width="7" height="26" rx="1.5" fill={bladeSailFill} fillOpacity={isDark ? '0.62' : '0.82'} stroke={isDark ? '#594741' : '#8C5E3C'} strokeWidth="1.2" />
                <rect x="47" y="59" width="26" height="7" rx="1.5" fill={bladeSailFill} fillOpacity={isDark ? '0.62' : '0.82'} stroke={isDark ? '#594741' : '#8C5E3C'} strokeWidth="1.2" />
                <rect x="1" y="50" width="26" height="7" rx="1.5" fill={bladeSailFill} fillOpacity={isDark ? '0.62' : '0.82'} stroke={isDark ? '#594741' : '#8C5E3C'} strokeWidth="1.2" />
                <circle cx="37" cy="58" r="4" fill={cottageRoof} stroke={cottageStroke} strokeWidth="1.4" />
              </g>
            </svg>
          </div>
        )}
      </motion.div>

      {/* Foreground Meadow & Moonlight Rim */}
      <svg
        aria-hidden="true"
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
        viewBox="0 0 1440 220"
        preserveAspectRatio="none"
      >
        <path
          d="M0 176C310 142 620 192 940 162C1160 140 1320 154 1440 170V220H0V176Z"
          fill={hillFront}
          style={{ transition: 'fill 1s ease' }}
        />
        {isDark && (
          <path
            d="M0 176C310 142 620 192 940 162C1160 140 1320 154 1440 170"
            fill="none"
            stroke="#8EBAD0"
            strokeWidth="1.7"
            opacity="0.34"
          />
        )}
      </svg>

      {/* Interactive Meadow Wooden Lantern Post — Releases Fireflies When Clicked! */}
      {showWindmill && (
        <div
          ref={lanternRef}
          role="button"
          tabIndex={0}
          aria-label="Tap the meadow lantern"
          title="Click me to release fireflies! ✨"
          onClick={triggerLanternFireflies}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault()
              triggerLanternFireflies()
            }
          }}
          style={{
            position: 'absolute',
            left: '18%',
            bottom: '22px',
            width: '78px',
            height: '102px',
            pointerEvents: 'auto',
            cursor: 'pointer',
            outline: 'none',
          }}
        >
          <AnimatePresence>
            {lanternLit && !shouldReduceMotion && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.85 }}
                animate={{ opacity: 1, y: -14, scale: 1 }}
                exit={{ opacity: 0, y: -26 }}
                transition={{ duration: 0.35 }}
                style={{
                  position: 'absolute',
                  top: '-14px',
                  left: '-8px',
                  padding: '3px 11px',
                  borderRadius: '999px',
                  background: 'var(--surface-paper-solid)',
                  border: '1px solid var(--border-paper-strong)',
                  boxShadow: 'var(--shadow-sticker)',
                  fontFamily: 'var(--font-hand)',
                  fontSize: '1rem',
                  fontWeight: 700,
                  color: 'var(--tag-sun-ink)',
                  whiteSpace: 'nowrap',
                  pointerEvents: 'none',
                }}
              >
                ✨ Firefly wish!
              </motion.div>
            )}
          </AnimatePresence>

          <svg viewBox="0 0 74 98" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <radialGradient id={lanternHaloId} cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FFE68A" stopOpacity="0.9" />
                <stop offset="45%" stopColor="#F8AD42" stopOpacity="0.38" />
                <stop offset="100%" stopColor="#F8AD42" stopOpacity="0" />
              </radialGradient>
            </defs>
            <path
              d="M20 96V34C20 22 28 16 42 16H50"
              stroke={isDark ? '#4B382E' : '#7A5236'}
              strokeWidth="3.6"
              strokeLinecap="round"
            />
            <path d="M20 38L34 17" stroke={isDark ? '#3E2D25' : '#69452C'} strokeWidth="2.2" strokeLinecap="round" />

            <g
              style={{
                transformOrigin: '48px 16px',
                animation: lanternLit
                  ? 'lantern-kick 1.2s ease-in-out 1'
                  : 'lantern-sway 4.8s ease-in-out infinite',
              }}
            >
              {(isDark || lanternLit) && (
                <circle
                  cx="48"
                  cy="34"
                  r={lanternLit ? '31' : '26'}
                  fill={`url(#${lanternHaloId})`}
                  style={{ transformOrigin: '48px 34px', animation: 'lantern-pulse 3.6s ease-in-out infinite' }}
                />
              )}
              <line x1="48" y1="16" x2="48" y2="23" stroke={isDark ? '#2B211C' : '#5B3B24'} strokeWidth="1.5" />
              <rect x="43" y="23" width="10" height="2.6" rx="1" fill="#4A3224" />
              <ellipse
                cx="48"
                cy="33.5"
                rx="8.2"
                ry="10"
                fill={isDark || lanternLit ? '#FFE27A' : '#FCE5B4'}
                stroke={isDark ? '#D9892B' : '#B56B45'}
                strokeWidth="1.4"
              />
              <circle cx="48" cy="33.5" r="3.4" fill={isDark || lanternLit ? '#FFFDF0' : '#F8B956'} />
              <path d="M40.5 31H55.5M40.5 36H55.5" stroke={isDark ? '#E09234' : '#C97C50'} strokeWidth="0.9" opacity="0.65" />
              <rect x="44" y="42.8" width="8" height="2.4" rx="1" fill="#4A3224" />
            </g>
          </svg>
        </div>
      )}

      {/* Swaying Wildflower & Grass Tufts */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          bottom: '4px',
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'space-around',
          padding: '0 4%',
        }}
      >
        {[0, 1, 2, 3, 4, 5, 6].map((idx) => (
          <svg
            key={idx}
            width="54"
            height="34"
            viewBox="0 0 54 34"
            fill="none"
            style={{
              transformOrigin: 'bottom center',
              animation: `grass-sway ${3.4 + (idx % 3) * 0.7}s ease-in-out infinite ${idx * 0.3}s`,
              opacity: 0.92,
            }}
          >
            <path d="M12 34C11 23 7 15 3 9" stroke={grassStrokeA} strokeWidth="2.2" strokeLinecap="round" />
            <path d="M22 34C22 21 25 13 29 6" stroke={grassStrokeB} strokeWidth="2.2" strokeLinecap="round" />
            <path d="M33 34C35 24 40 16 46 11" stroke={grassStrokeA} strokeWidth="2.2" strokeLinecap="round" />
            <circle
              cx={idx % 2 === 0 ? '29' : '46'}
              cy={idx % 2 === 0 ? '6' : '10'}
              r="3.5"
              fill={isDark ? (idx % 2 === 0 ? '#DCEBFF' : '#FCE694') : idx % 3 === 0 ? '#FFFDF7' : '#F8D66D'}
            />
            <circle
              cx={idx % 2 === 0 ? '29' : '46'}
              cy={idx % 2 === 0 ? '6' : '10'}
              r="1.4"
              fill={isDark ? '#F5B04C' : '#E58B5B'}
            />
            {isDark && (
              <>
                <circle cx="5" cy="11" r="1.2" fill="#E6F8FF" opacity="0.88" />
                <circle cx="25" cy="15" r="1.05" fill="#D8F77C" opacity="0.82" />
              </>
            )}
          </svg>
        ))}
      </div>

      {fadeToCanvas && (
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: 0,
            height: '46px',
            background: 'linear-gradient(180deg, transparent 0%, var(--canvas-cream) 100%)',
            pointerEvents: 'none',
          }}
        />
      )}
    </div>
  )
}

export function BotanicalSprig({ style = {}, flip = false }) {
  return (
    <svg
      width="68"
      height="48"
      viewBox="0 0 68 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      style={{
        transform: flip ? 'scaleX(-1)' : undefined,
        pointerEvents: 'none',
        ...style,
      }}
    >
      <path d="M6 42C20 30 38 19 60 12" stroke="#5E9A57" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M22 29C17 20 20 12 28 10C29 18 27 25 22 29Z" fill="#93C578" />
      <path d="M37 21C34 12 38 6 46 5C46 13 43 18 37 21Z" fill="#77B264" />
      <path d="M28 27C36 28 42 33 43 40C35 39 30 34 28 27Z" fill="#A9D48E" />
      <circle cx="59" cy="12" r="4.5" fill="#FCE588" />
      <circle cx="59" cy="12" r="1.8" fill="#E07E5A" />
    </svg>
  )
}

export function AnimatedHeroTitle({ text, highlightWords = [], className = 'display-title', style = {} }) {
  const shouldReduceMotion = useReducedMotion()
  const words = text.split(' ')

  if (shouldReduceMotion) {
    return (
      <h1 className={className} style={style}>
        {words.map((word, idx) => {
          const clean = word.replace(/[.,—!?]/g, '').toLowerCase()
          const isHighlighted = highlightWords.includes(clean)
          return (
            <span key={idx}>
              <span className={isHighlighted ? 'brush-highlight' : undefined}>{word}</span>
              {idx < words.length - 1 ? ' ' : ''}
            </span>
          )
        })}
      </h1>
    )
  }

  return (
    <motion.h1
      className={className}
      style={style}
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.06,
            delayChildren: 0.08,
          },
        },
      }}
    >
      {words.map((word, idx) => {
        const clean = word.replace(/[.,—!?]/g, '').toLowerCase()
        const isHighlighted = highlightWords.includes(clean)
        return (
          <span key={idx} style={{ display: 'inline-block', whiteSpace: 'pre' }}>
            <motion.span
              style={{ display: 'inline-block' }}
              className={isHighlighted ? 'brush-highlight' : undefined}
              variants={{
                hidden: { opacity: 0, y: 18, scale: 0.96 },
                visible: {
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  transition: { duration: 0.52, ease: [0.22, 1, 0.36, 1] },
                },
              }}
            >
              {word}
            </motion.span>
            {idx < words.length - 1 ? ' ' : ''}
          </span>
        )
      })}
    </motion.h1>
  )
}

export function SkillCharmIcon({ name }) {
  const key = name.toLowerCase()
  const common = { width: 26, height: 26, viewBox: '0 0 28 28', fill: 'none', 'aria-hidden': true }

  switch (key) {
    case 'react':
      return (
        <svg {...common}>
          <circle cx="14" cy="14" r="2.6" fill="#53B3CC" />
          <ellipse cx="14" cy="14" rx="11" ry="4.5" stroke="#53B3CC" strokeWidth="1.8" />
          <ellipse cx="14" cy="14" rx="11" ry="4.5" transform="rotate(60 14 14)" stroke="#74B86C" strokeWidth="1.8" />
          <ellipse cx="14" cy="14" rx="11" ry="4.5" transform="rotate(120 14 14)" stroke="#53B3CC" strokeWidth="1.8" />
        </svg>
      )
    case 'vue':
    case 'vue.js':
      return (
        <svg {...common}>
          <path d="M4 6L14 23L24 6H19.5L14 15.5L8.5 6H4Z" fill="#68A863" stroke="#355E3B" strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M9 6L14 14.5L19 6H15.6L14 8.8L12.4 6H9Z" fill="#C7E5B4" />
        </svg>
      )
    case 'next.js':
      return (
        <svg {...common}>
          <circle cx="14" cy="14" r="10.5" fill="#FFF8E7" stroke="#3A4A3E" strokeWidth="1.8" />
          <path d="M10 19V9L19.5 20.5" stroke="#3A4A3E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M18 9V15" stroke="#5E9A57" strokeWidth="2" strokeLinecap="round" />
        </svg>
      )
    case 'laravel':
      return (
        <svg {...common}>
          <path d="M14 4L22 8.5V17.5L14 22L6 17.5V8.5L14 4Z" fill="#FADCD4" stroke="#D96B56" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M14 4V13M14 13L22 8.5M14 13L6 8.5M14 13V22" stroke="#D96B56" strokeWidth="1.4" />
        </svg>
      )
    case 'node.js':
      return (
        <svg {...common}>
          <path d="M14 3.5L23 8.7V19.3L14 24.5L5 19.3V8.7L14 3.5Z" fill="#DCF0CE" stroke="#4D884C" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M14 9C11 11 10 15 14 19C18 15 17 11 14 9Z" fill="#6CA862" />
        </svg>
      )
    case 'mysql':
      return (
        <svg {...common}>
          <ellipse cx="14" cy="8" rx="8.5" ry="3.5" fill="#D5ECF6" stroke="#3C7D9E" strokeWidth="1.7" />
          <path d="M5.5 8V14C5.5 15.9 9.3 17.5 14 17.5C18.7 17.5 22.5 15.9 22.5 14V8" stroke="#3C7D9E" strokeWidth="1.7" />
          <path d="M5.5 14V20C5.5 21.9 9.3 23.5 14 23.5C18.7 23.5 22.5 21.9 22.5 20V14" stroke="#3C7D9E" strokeWidth="1.7" />
        </svg>
      )
    case 'typescript':
      return (
        <svg {...common}>
          <rect x="4.5" y="4.5" width="19" height="19" rx="5" fill="#D8ECF8" stroke="#2F668A" strokeWidth="1.8" />
          <path d="M8.5 11H13.5M11 11V19" stroke="#2F668A" strokeWidth="2" strokeLinecap="round" />
          <path d="M19.5 12C18.8 11.2 16.5 11 16.2 12.6C15.9 14.4 19.8 14.5 19.5 16.9C19.2 18.8 16.7 18.8 15.8 17.9" stroke="#2F668A" strokeWidth="1.9" strokeLinecap="round" />
        </svg>
      )
    case 'figma':
      return (
        <svg {...common}>
          <circle cx="17" cy="14" r="3.2" fill="#7AB8D9" stroke="#4A4036" strokeWidth="1.4" />
          <path d="M11 5H14V11H11C9.3 11 8 9.7 8 8C8 6.3 9.3 5 11 5Z" fill="#E88B78" stroke="#4A4036" strokeWidth="1.4" />
          <path d="M14 5H17C18.7 5 20 6.3 20 8C20 9.7 18.7 11 17 11H14V5Z" fill="#F4B895" stroke="#4A4036" strokeWidth="1.4" />
          <path d="M11 11H14V17H11C9.3 17 8 15.7 8 14C8 12.3 9.3 11 11 11Z" fill="#C5A3D9" stroke="#4A4036" strokeWidth="1.4" />
          <path d="M11 17H14V20C14 21.7 12.7 23 11 23C9.3 23 8 21.7 8 20C8 18.3 9.3 17 11 17Z" fill="#88C480" stroke="#4A4036" strokeWidth="1.4" />
        </svg>
      )
    case 'github':
      return (
        <svg {...common}>
          <circle cx="14" cy="14" r="10" fill="#F3EAD6" stroke="#4A3E31" strokeWidth="1.8" />
          <path d="M14 8L15.7 11.7L19.8 12.2L16.7 14.9L17.6 18.9L14 16.9L10.4 18.9L11.3 14.9L8.2 12.2L12.3 11.7L14 8Z" fill="#F2C14E" stroke="#6B4D1B" strokeWidth="1.3" strokeLinejoin="round" />
        </svg>
      )
    case 'vercel':
    default:
      return (
        <svg {...common}>
          <path d="M14 5.5L23.5 21.5H4.5L14 5.5Z" fill="#FCE9B5" stroke="#5A452A" strokeWidth="1.8" strokeLinejoin="round" />
          <circle cx="14" cy="3.5" r="1.5" fill="#E8A838" />
        </svg>
      )
  }
}
