import { useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'

export function WatercolorCloud({ className = '', style = {}, tint = 'day', scale = 1 }) {
  const fillMain = tint === 'sunset' ? '#FFF1E0' : '#FFFFFF'
  const fillShadow = tint === 'sunset' ? '#F3B391' : '#D4EAF4'
  const fillWarm = tint === 'sunset' ? '#F8CE9F' : '#FDF6E7'

  return (
    <svg
      viewBox="0 0 320 130"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ transform: `scale(${scale})`, ...style }}
      aria-hidden="true"
    >
      {/* Soft bottom watercolor wash shadow */}
      <path
        d="M36 104C20 104 10 94 12 81C14 69 26 62 39 63C44 45 62 33 83 36C96 18 122 10 147 17C168 23 183 38 189 54C203 47 222 50 232 62C247 59 264 66 270 79C286 80 299 89 298 100C297 110 284 114 265 114H48C43 114 39 109 36 104Z"
        fill={fillShadow}
        opacity="0.65"
      />
      {/* Warm inner cream puff */}
      <path
        d="M44 98C28 98 18 89 20 76C22 65 33 58 46 59C51 41 69 29 90 33C104 14 130 7 154 15C175 21 188 37 194 52C208 45 226 48 236 60C250 58 266 65 271 77C284 78 294 86 293 95C292 103 281 107 264 107H54C49 107 46 103 44 98Z"
        fill={fillWarm}
        opacity="0.9"
      />
      {/* Sunlit top cloud crests */}
      <path
        d="M52 91C37 91 27 83 29 72C31 61 42 55 54 56C59 39 76 28 96 32C110 14 134 8 157 15C177 21 189 36 195 50C208 44 224 47 233 58C247 56 261 63 265 74C276 75 284 82 283 89C282 95 272 98 256 98H62C57 98 54 95 52 91Z"
        fill={fillMain}
        opacity="0.94"
      />
    </svg>
  )
}

export function SkyBackground({ variant = 'day' }) {
  const shouldReduceMotion = useReducedMotion()
  const { scrollY } = useScroll()

  const ySlow = useTransform(scrollY, [0, 1200], [0, shouldReduceMotion ? 0 : -65])
  const yMid = useTransform(scrollY, [0, 1200], [0, shouldReduceMotion ? 0 : -120])
  const yFast = useTransform(scrollY, [0, 1200], [0, shouldReduceMotion ? 0 : -180])

  const isSunset = variant === 'sunset'
  const paintingUrl = isSunset ? '/illustrations/sunset-valley.jpg' : '/illustrations/meadow-hero.jpg'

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
      {/* Base Watercolor Sky Wash */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: isSunset
            ? 'linear-gradient(180deg, #E28E75 0%, #F4BC93 34%, #FBE2BA 66%, var(--canvas-cream) 100%)'
            : 'linear-gradient(180deg, #91CAE6 0%, #C4E5F4 36%, #EBF6FA 68%, var(--canvas-cream) 100%)',
        }}
      />

      {/* Soft Hand-Painted Watercolor Panorama Blended Gently into Paper Canvas */}
      <motion.div
        style={{
          position: 'absolute',
          inset: '-40px 0 0 0',
          y: ySlow,
          backgroundImage: `url(${paintingUrl})`,
          backgroundSize: 'cover',
          backgroundPosition: isSunset ? 'center 38%' : 'center 32%',
          opacity: isSunset ? 0.42 : 0.34,
          mixBlendMode: 'multiply',
          WebkitMaskImage: 'linear-gradient(180deg, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.65) 52%, transparent 94%)',
          maskImage: 'linear-gradient(180deg, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.65) 52%, transparent 94%)',
        }}
      />

      {/* Warm Sun / Golden Hour Radiance */}
      <div
        style={{
          position: 'absolute',
          top: isSunset ? '120px' : '48px',
          right: isSunset ? '18%' : '12%',
          width: isSunset ? '380px' : '290px',
          height: isSunset ? '380px' : '290px',
          borderRadius: '50%',
          background: isSunset
            ? 'radial-gradient(circle, rgba(255, 240, 188, 0.78) 0%, rgba(248, 179, 130, 0.32) 48%, transparent 74%)'
            : 'radial-gradient(circle, rgba(255, 250, 218, 0.85) 0%, rgba(253, 234, 162, 0.28) 50%, transparent 74%)',
        }}
      />

      {/* Parallax Cloud Layer 1 (Distant) */}
      <motion.div
        style={{
          position: 'absolute',
          top: '76px',
          left: '4%',
          width: '280px',
          opacity: 0.78,
          y: ySlow,
        }}
      >
        <div style={{ animation: 'cloud-drift 18s ease-in-out infinite' }}>
          <WatercolorCloud tint={variant} />
        </div>
      </motion.div>

      {/* Parallax Cloud Layer 2 (Midground Right) */}
      <motion.div
        style={{
          position: 'absolute',
          top: '110px',
          right: '5%',
          width: '340px',
          opacity: 0.86,
          y: yMid,
        }}
      >
        <div style={{ animation: 'cloud-drift 23s ease-in-out infinite reverse' }}>
          <WatercolorCloud tint={variant} />
        </div>
      </motion.div>

      {/* Parallax Cloud Layer 3 (Foreground Soft Puff) */}
      <motion.div
        style={{
          position: 'absolute',
          top: '250px',
          left: '42%',
          width: '230px',
          opacity: 0.56,
          y: yFast,
        }}
      >
        <div style={{ animation: 'cloud-drift 20s ease-in-out infinite 2s' }}>
          <WatercolorCloud tint={variant} />
        </div>
      </motion.div>
    </div>
  )
}

export function MeadowHorizon({ variant = 'day', showWindmill = true, fadeToCanvas = false }) {
  const ref = useRef(null)
  const shouldReduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const backHillY = useTransform(scrollYProgress, [0, 1], [shouldReduceMotion ? 0 : 18, shouldReduceMotion ? 0 : -18])
  const midHillY = useTransform(scrollYProgress, [0, 1], [shouldReduceMotion ? 0 : 28, shouldReduceMotion ? 0 : -24])

  const isSunset = variant === 'sunset'
  const hillBack = isSunset ? '#7D8C6D' : '#A9D18E'
  const hillMid = isSunset ? '#526D53' : '#79B469'
  const hillFront = isSunset ? '#354F3E' : '#558E4F'
  const cottageWall = isSunset ? '#F3DEC0' : '#FAF0DC'
  const cottageRoof = isSunset ? '#A95545' : '#C96A50'
  const windowFill = isSunset ? '#FFD97D' : '#FCE9A6'

  return (
    <div
      ref={ref}
      aria-hidden="true"
      style={{
        position: 'relative',
        width: '100%',
        height: showWindmill ? '210px' : '145px',
        overflow: 'hidden',
        pointerEvents: 'none',
        marginTop: '-24px',
        zIndex: 2,
      }}
    >
      {/* Distant Rolling Hill */}
      <motion.svg
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', y: backHillY }}
        viewBox="0 0 1440 220"
        preserveAspectRatio="none"
      >
        <path
          d="M0 135C210 78 440 68 690 112C950 158 1190 92 1440 74V220H0V135Z"
          fill={hillBack}
          opacity="0.72"
        />
      </motion.svg>

      {/* Midground Rolling Hill + Optional Original Windmill Cottage */}
      <motion.div style={{ position: 'absolute', inset: 0, y: midHillY }}>
        <svg
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
          viewBox="0 0 1440 220"
          preserveAspectRatio="none"
        >
          <path
            d="M0 156C260 118 510 165 790 124C1040 87 1255 96 1440 132V220H0V156Z"
            fill={hillMid}
            opacity="0.88"
          />
        </svg>

        {showWindmill && (
          <div
            style={{
              position: 'absolute',
              right: '13%',
              bottom: '54px',
              width: '116px',
              height: '126px',
            }}
          >
            <svg viewBox="0 0 120 130" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Gentle Chimney Smoke Puffs */}
              <circle cx="84" cy="36" r="4.5" fill="#FFFDF7" opacity="0.55" />
              <circle cx="89" cy="26" r="6" fill="#FFFDF7" opacity="0.4" />
              <circle cx="96" cy="16" r="7.5" fill="#FFFDF7" opacity="0.25" />

              {/* Chimney */}
              <rect x="79" y="44" width="8" height="16" rx="2" fill="#9E5A47" />

              {/* Cozy Cottage Body */}
              <path d="M40 72L64 50L88 72V106H40V72Z" fill={cottageWall} stroke="#6E5039" strokeWidth="1.8" />
              {/* Pitched Roof */}
              <path d="M34 74L64 46L94 74" stroke={cottageRoof} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
              {/* Glowing Cottage Windows & Wooden Door */}
              <rect x="48" y="78" width="11" height="11" rx="2" fill={windowFill} stroke="#6E5039" strokeWidth="1.5" />
              <rect x="67" y="80" width="11" height="26" rx="3" fill="#8C5E3C" stroke="#5B3B24" strokeWidth="1.5" />

              {/* Windmill Tower */}
              <path d="M24 106L30 56H44L50 106H24Z" fill="#EAD7B7" stroke="#6E5039" strokeWidth="1.8" />
              <path d="M26 57L37 44L48 57H26Z" fill={cottageRoof} stroke="#6E5039" strokeWidth="1.5" />

              {/* Rotating Wooden Windmill Blades */}
              <g style={{ transformOrigin: '37px 58px', animation: 'windmill-spin 18s linear infinite' }}>
                <line x1="37" y1="20" x2="37" y2="96" stroke="#6E472B" strokeWidth="2.4" strokeLinecap="round" />
                <line x1="-1" y1="58" x2="75" y2="58" stroke="#6E472B" strokeWidth="2.4" strokeLinecap="round" />
                <rect x="38" y="22" width="7" height="26" rx="1.5" fill="#FFF8E8" fillOpacity="0.82" stroke="#8C5E3C" strokeWidth="1.2" />
                <rect x="29" y="68" width="7" height="26" rx="1.5" fill="#FFF8E8" fillOpacity="0.82" stroke="#8C5E3C" strokeWidth="1.2" />
                <rect x="47" y="59" width="26" height="7" rx="1.5" fill="#FFF8E8" fillOpacity="0.82" stroke="#8C5E3C" strokeWidth="1.2" />
                <rect x="1" y="50" width="26" height="7" rx="1.5" fill="#FFF8E8" fillOpacity="0.82" stroke="#8C5E3C" strokeWidth="1.2" />
                <circle cx="37" cy="58" r="4" fill="#C96A50" stroke="#5B3B24" strokeWidth="1.4" />
              </g>
            </svg>
          </div>
        )}
      </motion.div>

      {/* Foreground Meadow & Swaying Grass / Wildflowers */}
      <svg
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
        viewBox="0 0 1440 220"
        preserveAspectRatio="none"
      >
        <path
          d="M0 176C310 142 620 192 940 162C1160 140 1320 154 1440 170V220H0V176Z"
          fill={hillFront}
        />
      </svg>

      {/* Swaying Wildflower & Grass Tufts */}
      <div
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
              opacity: 0.9,
            }}
          >
            <path d="M12 34C11 23 7 15 3 9" stroke={isSunset ? '#8EB07D' : '#AEDB8F'} strokeWidth="2.2" strokeLinecap="round" />
            <path d="M22 34C22 21 25 13 29 6" stroke={isSunset ? '#A2C28E' : '#C7E8AC'} strokeWidth="2.2" strokeLinecap="round" />
            <path d="M33 34C35 24 40 16 46 11" stroke={isSunset ? '#8EB07D' : '#AEDB8F'} strokeWidth="2.2" strokeLinecap="round" />
            {/* Tiny Wildflower Blossom */}
            <circle cx={idx % 2 === 0 ? '29' : '46'} cy={idx % 2 === 0 ? '6' : '10'} r="3.5" fill={idx % 3 === 0 ? '#FFFDF7' : '#F8D66D'} />
            <circle cx={idx % 2 === 0 ? '29' : '46'} cy={idx % 2 === 0 ? '6' : '10'} r="1.4" fill="#E58B5B" />
          </svg>
        ))}
      </div>

      {fadeToCanvas && (
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: 0,
            height: '46px',
            background: 'linear-gradient(180deg, rgba(250, 244, 228, 0) 0%, rgba(250, 244, 228, 0.72) 65%, var(--canvas-cream) 100%)',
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
          <circle cx="14" cy="14" r="2.6" fill="#3B8EA5" />
          <ellipse cx="14" cy="14" rx="11" ry="4.5" stroke="#3B8EA5" strokeWidth="1.8" />
          <ellipse cx="14" cy="14" rx="11" ry="4.5" transform="rotate(60 14 14)" stroke="#5E9A57" strokeWidth="1.8" />
          <ellipse cx="14" cy="14" rx="11" ry="4.5" transform="rotate(120 14 14)" stroke="#3B8EA5" strokeWidth="1.8" />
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
          <path d="M14 4L22 8.5V17.5L14 22L6 17.5V8.5L14 4Z" fill="#FADCD4" stroke="#C95B48" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M14 4V13M14 13L22 8.5M14 13L6 8.5M14 13V22" stroke="#C95B48" strokeWidth="1.4" />
        </svg>
      )
    case 'node.js':
      return (
        <svg {...common}>
          <path d="M14 3.5L23 8.7V19.3L14 24.5L5 19.3V8.7L14 3.5Z" fill="#DCF0CE" stroke="#467A45" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M14 9C11 11 10 15 14 19C18 15 17 11 14 9Z" fill="#6CA862" />
        </svg>
      )
    case 'mysql':
      return (
        <svg {...common}>
          <ellipse cx="14" cy="8" rx="8.5" ry="3.5" fill="#D5ECF6" stroke="#336B87" strokeWidth="1.7" />
          <path d="M5.5 8V14C5.5 15.9 9.3 17.5 14 17.5C18.7 17.5 22.5 15.9 22.5 14V8" stroke="#336B87" strokeWidth="1.7" />
          <path d="M5.5 14V20C5.5 21.9 9.3 23.5 14 23.5C18.7 23.5 22.5 21.9 22.5 20V14" stroke="#336B87" strokeWidth="1.7" />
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
