import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { useReveal } from '../hooks/useReveal'
import SafeImage from '../components/SafeImage'
import TiltCard from '../components/TiltCard'
import { AnimatedHeroTitle, BotanicalSprig, SkillCharmIcon } from '../components/GhibliScenery'

const css = `
  .about-grid {
    display: grid;
    grid-template-columns: 1.12fr 0.88fr;
    gap: 42px;
    align-items: center;
  }
  .edu-grid {
    display: grid;
    grid-template-columns: 0.94fr 1.06fr;
    margin-top: 32px;
    gap: 26px;
    align-items: stretch;
  }
  .values-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    margin-top: 32px;
    gap: 22px;
  }

  /* Polaroid / Atelier Painting Frame (with 3D Diorama Tilt + Night Lantern Glow) */
  .polaroid-frame {
    background: var(--surface-polaroid-gradient);
    padding: 20px 20px 28px;
    border-radius: 22px;
    border: 1.5px solid var(--border-paper-strong);
    box-shadow: var(--shadow-polaroid);
    position: relative;
  }
  .polaroid-frame:hover {
    box-shadow: var(--shadow-polaroid-hover);
  }
  .polaroid-canvas {
    border-radius: 14px;
    aspect-ratio: 4 / 4.8;
    overflow: hidden;
    position: relative;
    border: 2px solid var(--frame-border);
    box-shadow: inset 0 2px 10px rgba(24, 20, 14, 0.16);
  }
  .polaroid-canvas::after {
    content: '';
    position: absolute;
    inset: 0;
    background: radial-gradient(circle at 50% 35%, transparent 58%, rgba(246, 208, 138, 0.18) 100%);
    pointer-events: none;
  }
  .polaroid-caption {
    margin-top: 18px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    flex-wrap: wrap;
  }

  /* Education Journal Card + Vivid Studio Window Painting Frame */
  .edu-card {
    padding: 28px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    overflow: hidden;
  }
  .edu-window-art {
    margin-top: 22px;
    height: 204px;
    border-radius: 18px;
    overflow: hidden;
    border: 3px solid var(--frame-border);
    box-shadow: var(--shadow-soft);
    position: relative;
  }
  .edu-card:hover .edu-window-art img {
    transform: scale(1.04);
  }
  .edu-window-caption {
    position: absolute;
    bottom: 10px;
    right: 10px;
    padding: 3px 11px;
    border-radius: 999px;
    background: var(--surface-paper);
    backdrop-filter: blur(6px);
    border: 1px solid var(--border-paper-strong);
    font-family: var(--font-hand);
    font-size: 1rem;
    font-weight: 700;
    color: var(--ink-main);
  }

  /* Collectibles Curio Box ("Item Koleksi") */
  .curio-box {
    padding: 28px;
  }
  .curio-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    flex-wrap: wrap;
  }
  .collectibles-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(126px, 1fr));
    gap: 12px;
    margin-top: 20px;
  }
  .collectible-charm {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px 12px;
    border-radius: 16px;
    background: var(--surface-charm-gradient);
    border: 1.5px solid var(--border-wood);
    box-shadow: 0 4px 10px rgba(18, 14, 10, 0.12), inset 0 1px 0 var(--surface-wood-inner-border);
    font-family: var(--font-rounded);
    font-size: 0.9rem;
    font-weight: 600;
    color: var(--ink-wood);
    transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.3s ease, background-color 0.25s ease;
  }
  .collectible-charm:hover {
    transform: translateY(-5px) rotate(-1.8deg) scale(1.03);
    background: var(--surface-charm-hover);
    box-shadow: 0 12px 22px -6px rgba(18, 14, 10, 0.28), 0 0 0 2px rgba(247, 201, 104, 0.48), 0 0 18px rgba(248, 192, 96, 0.24);
  }
  .charm-medallion {
    width: 34px;
    height: 34px;
    border-radius: 12px;
    background: var(--surface-charm-medallion);
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  /* Values Cards */
  .value-card {
    padding: 28px 26px;
  }
  .value-emblem {
    width: 46px;
    height: 46px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 16px;
    font-size: 1.25rem;
    border: 1.5px solid var(--border-paper-strong);
  }

  @media (max-width: 980px) {
    .about-grid,
    .edu-grid,
    .values-grid {
      grid-template-columns: 1fr;
    }
    .polaroid-frame {
      max-width: 450px;
      margin: 0 auto;
    }
  }
`

const stack = ['React', 'Vue', 'Next.js', 'Laravel', 'Node.js', 'MySQL', 'TypeScript', 'Figma', 'GitHub', 'Vercel']

const values = [
  { title: 'Clear', desc: 'I like structure that feels direct, intentional, and easy to understand.', icon: '💧', tint: 'var(--sky-tint)' },
  { title: 'Fast', desc: 'I value quick iteration without losing the core quality of the product.', icon: '🍃', tint: 'var(--leaf-tint)' },
  { title: 'Functional', desc: 'Design should feel strong visually, but it still has to solve real problems.', icon: '🧭', tint: 'var(--sun-tint)' },
]

export default function About() {
  useReveal()
  const shouldReduceMotion = useReducedMotion()

  return (
    <div>
      <style>{css}</style>

      <section className="page-section page-hero">
        <div className="page-shell about-grid">
          <div>
            <div className="eyebrow leaf reveal">About Me</div>
            <AnimatedHeroTitle
              text="Adaptable, detail-oriented, and focused on strong execution."
              highlightWords={['adaptable', 'strong']}
              style={{ marginTop: 20 }}
            />
            <p className="body-text muted reveal delay-2" style={{ marginTop: 20, fontWeight: 500 }}>
              I&apos;m Risky Januar, an Information Systems student at Universitas Gunadarma with a strong focus on fullstack web development, software engineering, and backend systems.
            </p>
            <p className="body-text muted reveal delay-3" style={{ marginTop: 14, fontWeight: 500 }}>
              I enjoy building web products that feel visually strong, easy to use, and maintainable as they grow.
            </p>
            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginTop: 28 }} className="reveal delay-4">
              <Link to="/contact" className="sticker-btn">Get In Touch →</Link>
              <a href="mailto:riskyjanuarlbs01@gmail.com" className="sticker-btn-outline">Send Email</a>
            </div>
          </div>

          <motion.div
            className="reveal-right"
            animate={shouldReduceMotion ? undefined : { y: [0, -6, 0] }}
            transition={shouldReduceMotion ? undefined : { duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          >
            <TiltCard className="polaroid-frame" maxTilt={6} baseRotate={2}>
              <div className="washi-tape sage" />
              <BotanicalSprig style={{ position: 'absolute', top: -10, right: -8, zIndex: 5 }} />
              <div className="polaroid-canvas">
                <SafeImage src="/photo/profile-2.jpeg" alt="Risky Januar" loading="lazy" />
              </div>
              <div className="polaroid-caption">
                <span className="tag sun">Fullstack Developer</span>
                <span className="hand-note">Risky Januar (Iky) ✦</span>
              </div>
            </TiltCard>
          </motion.div>
        </div>
      </section>

      <section className="page-section">
        <div className="page-shell">
          <div className="eyebrow peach reveal">Background</div>
          <h2 className="section-title reveal delay-1" style={{ marginTop: 16 }}>Education &amp; focus</h2>
          <div className="edu-grid">
            <div className="ghibli-card edu-card reveal delay-2">
              <div>
                <span className="tag sky">2023 — Present</span>
                <h3 className="card-title" style={{ marginTop: 18 }}>Bachelor of Information Systems</h3>
                <p className="body-text" style={{ marginTop: 12 }}>
                  Universitas Gunadarma, with a focus on database systems, programming fundamentals, and software engineering.
                </p>
              </div>
              <div className="edu-window-art" aria-hidden="true">
                <SafeImage src="/illustrations/workshop-desk.jpg" alt="" loading="lazy" />
                <span className="edu-window-caption">✦ Studio &amp; Craft</span>
              </div>
            </div>

            <div className="wood-card curio-box reveal delay-3">
              <div className="curio-header">
                <span className="tag peach">Stack Toolkit</span>
                <span className="hand-note" style={{ color: 'var(--ink-wood)' }}>✦ Studio Collectibles</span>
              </div>
              <div className="collectibles-grid">
                {stack.map((item) => (
                  <div key={item} className="collectible-charm">
                    <span className="charm-medallion">
                      <SkillCharmIcon name={item} />
                    </span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="page-shell">
          <div className="eyebrow sky reveal">Values</div>
          <h2 className="section-title reveal delay-1" style={{ marginTop: 16 }}>How I work</h2>
          <div className="values-grid">
            {values.map((value, index) => (
              <TiltCard
                key={value.title}
                className={`ghibli-card value-card reveal delay-${index + 1}`}
                maxTilt={4.5}
              >
                <div className="value-emblem" style={{ background: value.tint }} aria-hidden="true">
                  {value.icon}
                </div>
                <h3 className="card-title">{value.title}</h3>
                <p className="body-text" style={{ marginTop: 10 }}>{value.desc}</p>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
