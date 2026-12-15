import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { WatercolorCloud } from './GhibliScenery'

export default function Loader() {
  const shouldReduceMotion = useReducedMotion()
  const [visible, setVisible] = useState(() => !shouldReduceMotion)

  useEffect(() => {
    if (shouldReduceMotion) {
      setVisible(false)
      return
    }
    const timer = setTimeout(() => setVisible(false), 1650)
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
            background: 'linear-gradient(180deg, #98CEE8 0%, #D9EFF8 48%, #FBF0D9 85%, #E7F0D8 100%)',
          }}
        >
          {/* Rising Morning Sun */}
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

          {/* Parting Left Watercolor Cloud */}
          <motion.div
            initial={{ x: 24, opacity: 0.96 }}
            animate={{ x: -150, opacity: 0.5 }}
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
            <WatercolorCloud tint="day" />
          </motion.div>

          {/* Parting Right Watercolor Cloud */}
          <motion.div
            initial={{ x: -24, opacity: 0.96 }}
            animate={{ x: 150, opacity: 0.5 }}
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
            <WatercolorCloud tint="sunset" />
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
              background: 'rgba(255, 253, 247, 0.84)',
              border: '1.5px solid rgba(86, 114, 84, 0.22)',
              boxShadow: '0 12px 30px rgba(58, 84, 60, 0.12)',
              backdropFilter: 'blur(6px)',
            }}
          >
            <div
              style={{
                fontFamily: 'var(--font-hand)',
                fontSize: '1.25rem',
                color: 'var(--meadow-deep)',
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
                color: 'var(--ink-main)',
                letterSpacing: '-0.01em',
                marginTop: 2,
              }}
            >
              Risky Januar
            </div>
          </motion.div>

          {/* Rolling Green Meadow Silhouette at Bottom */}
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
            <path d="M0 95C320 35 660 125 1020 75C1210 48 1345 64 1440 85V160H0V95Z" fill="#8CC274" opacity="0.7" />
            <path d="M0 118C380 82 760 142 1140 102C1280 88 1380 96 1440 108V160H0V118Z" fill="#5B9654" />
          </motion.svg>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
