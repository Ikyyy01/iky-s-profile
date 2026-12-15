import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { WatercolorCloud, GhibliMoon } from './GhibliScenery'
import { useTheme } from '../context/ThemeContext'

const LOADER_STARS = [
  { x: '10%', y: '14%', r: 2.1 },
  { x: '18%', y: '28%', r: 1.4 },
  { x: '25%', y: '11%', r: 1.8 },
  { x: '33%', y: '22%', r: 1.3 },
  { x: '42%', y: '13%', r: 2.2 },
  { x: '51%', y: '18%', r: 1.5 },
  { x: '60%', y: '10%', r: 2.0 },
  { x: '68%', y: '24%', r: 1.4 },
  { x: '76%', y: '14%', r: 2.3 },
  { x: '84%', y: '27%', r: 1.6 },
  { x: '91%', y: '16%', r: 1.8 },
  { x: '14%', y: '42%', r: 1.3 },
  { x: '28%', y: '38%', r: 1.7 },
  { x: '73%', y: '39%', r: 1.6 },
  { x: '87%', y: '43%', r: 1.4 },
  { x: '38%', y: '31%', r: 1.2 },
  { x: '63%', y: '32%', r: 1.3 },
  { x: '21%', y: '52%', r: 1.2 },
  { x: '81%', y: '53%', r: 1.5 },
  { x: '47%', y: '8%', r: 1.6 },
]

export default function Loader() {
  const shouldReduceMotion = useReducedMotion()
  const { isDark } = useTheme()
  const [visible, setVisible] = useState(() => !shouldReduceMotion)

  useEffect(() => {
    if (shouldReduceMotion) {
      setVisible(false)
      return
    }
    const timer = setTimeout(() => setVisible(false), 1700)
    return () => clearTimeout(timer)
  }, [shouldReduceMotion])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="ghibli-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }}
          aria-label="Loading Risky Januar Portfolio"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 10000,
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            background: isDark
              ? 'linear-gradient(180deg, #0B1124 0%, #1A2348 48%, #34315A 82%, #1A283B 100%)'
              : 'linear-gradient(180deg, #98CEE8 0%, #D9EFF8 48%, #FBF0D9 85%, #E7F0D8 100%)',
          }}
        >
          {/* Night Mode: Stars Appearing One by One */}
          {isDark && (
            <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }} aria-hidden="true">
              {LOADER_STARS.map((star, idx) => (
                <motion.span
                  key={idx}
                  initial={{ opacity: 0, scale: 0.2 }}
                  animate={{ opacity: 0.92, scale: 1 }}
                  transition={{ duration: 0.45, delay: 0.05 + idx * 0.045, ease: 'easeOut' }}
                  style={{
                    position: 'absolute',
                    left: star.x,
                    top: star.y,
                    width: star.r * 2.2,
                    height: star.r * 2.2,
                    borderRadius: '50%',
                    background: idx % 3 === 0 ? '#FFE8A3' : '#FFFDF2',
                    boxShadow: `0 0 ${star.r * 4}px rgba(255, 244, 198, 0.8)`,
                  }}
                />
              ))}
            </div>
          )}

          {/* Rising Morning Sun (Light) OR Rising Luminous Full Moon (Night) */}
          {isDark ? (
            <motion.div
              initial={{ y: 84, scale: 0.8, opacity: 0.2 }}
              animate={{ y: -14, scale: 1, opacity: 1 }}
              transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
              style={{ marginBottom: -18, position: 'relative', zIndex: 1 }}
            >
              <GhibliMoon size={122} />
            </motion.div>
          ) : (
            <motion.div
              initial={{ y: 74, scale: 0.82, opacity: 0.3 }}
              animate={{ y: -12, scale: 1, opacity: 1 }}
              transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
              style={{
                width: 132,
                height: 132,
                borderRadius: '50%',
                background: 'radial-gradient(circle, #FFFDF2 15%, #FCE081 55%, rgba(244, 190, 92, 0.25) 78%, transparent 100%)',
                boxShadow: '0 0 80px 24px rgba(252, 222, 130, 0.55)',
                marginBottom: -28,
                position: 'relative',
                zIndex: 1,
              }}
            />
          )}

          {/* Parting Left Watercolor Cloud */}
          <motion.div
            initial={{ x: 24, opacity: 0.96 }}
            animate={{ x: -150, opacity: isDark ? 0.58 : 0.5 }}
            transition={{ duration: 1.55, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: 'absolute',
              width: 'min(360px, 68vw)',
              left: 'calc(50% - 210px)',
              top: 'calc(50% - 95px)',
              zIndex: 2,
              pointerEvents: 'none',
            }}
          >
            <WatercolorCloud tint={isDark ? 'night' : 'day'} />
          </motion.div>

          {/* Parting Right Watercolor Cloud */}
          <motion.div
            initial={{ x: -24, opacity: 0.96 }}
            animate={{ x: 150, opacity: isDark ? 0.58 : 0.5 }}
            transition={{ duration: 1.55, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: 'absolute',
              width: 'min(360px, 68vw)',
              right: 'calc(50% - 210px)',
              top: 'calc(50% - 75px)',
              zIndex: 2,
              pointerEvents: 'none',
            }}
          >
            <WatercolorCloud tint={isDark ? 'night' : 'sunset'} />
          </motion.div>

          {/* Storybook Title Crest */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.25, ease: 'easeOut' }}
            style={{
              position: 'relative',
              zIndex: 3,
              textAlign: 'center',
              marginTop: 36,
              padding: '14px 28px',
              borderRadius: '999px',
              background: isDark ? 'rgba(29, 38, 66, 0.86)' : 'rgba(255, 253, 247, 0.84)',
              border: isDark ? '1.5px solid rgba(248, 198, 104, 0.36)' : '1.5px solid rgba(86, 114, 84, 0.22)',
              boxShadow: isDark
                ? '0 14px 34px rgba(5, 8, 20, 0.6), 0 0 24px rgba(248, 192, 96, 0.18)'
                : '0 12px 30px rgba(58, 84, 60, 0.12)',
              backdropFilter: 'blur(6px)',
            }}
          >
            <div
              style={{
                fontFamily: 'var(--font-hand)',
                fontSize: '1.25rem',
                color: isDark ? '#D8F77C' : 'var(--meadow-deep)',
                letterSpacing: '0.03em',
              }}
            >
              ✦ Welcome to the studio of
            </div>
            <div
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.6rem, 4vw, 2.2rem)',
                fontWeight: 800,
                color: isDark ? '#F4EFE0' : 'var(--ink-main)',
                letterSpacing: '-0.01em',
                marginTop: 2,
              }}
            >
              Risky Januar
            </div>
          </motion.div>

          {/* Rolling Meadow / Moonlit Hills Silhouette at Bottom */}
          <motion.svg
            initial={{ y: 30, opacity: 0.7 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1.1, ease: 'easeOut' }}
            viewBox="0 0 1440 160"
            preserveAspectRatio="none"
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              width: '100%',
              height: '130px',
              pointerEvents: 'none',
            }}
          >
            <path
              d="M0 95C320 35 660 125 1020 75C1210 48 1345 64 1440 85V160H0V95Z"
              fill={isDark ? '#1E3348' : '#8CC274'}
              opacity={isDark ? '0.85' : '0.7'}
            />
            <path
              d="M0 118C380 82 760 142 1140 102C1280 88 1380 96 1440 108V160H0V118Z"
              fill={isDark ? '#122130' : '#5B9654'}
            />
            {isDark && (
              <path
                d="M0 118C380 82 760 142 1140 102C1280 88 1380 96 1440 108"
                fill="none"
                stroke="#9EC4DC"
                strokeWidth="1.6"
                opacity="0.38"
              />
            )}
          </motion.svg>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
