import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { useReveal } from '../hooks/useReveal'
import SafeImage from '../components/SafeImage'
import TiltCard from '../components/TiltCard'
import ProjectModal from '../components/ProjectModal'
import { PROJECTS_DATA } from '../data/projectsData'
import { AnimatedHeroTitle, BotanicalSprig, MeadowHorizon } from '../components/GhibliScenery'

const css = `
  .home-hero-section {
    padding-bottom: 28px;
  }
  .home-grid {
    display: grid;
    grid-template-columns: 1.14fr 0.86fr;
    gap: 40px;
    align-items: center;
  }
  .hero-actions,
  .hero-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
  }
  .hero-actions {
    margin-top: 28px;
  }
  .hero-tags {
    margin-top: 22px;
  }
  .stats-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    margin-top: 28px;
    gap: 16px;
  }
  .stat-box {
    padding: 18px 20px;
    text-align: left;
    background: var(--surface-stat-box);
  }
  .stat-number {
    font-family: var(--font-display);
    font-size: 2.15rem;
    font-weight: 800;
    color: var(--meadow-deep);
    line-height: 1.1;
  }
  .stat-label {
    margin-top: 4px;
    font-family: var(--font-rounded);
    font-size: 0.84rem;
    font-weight: 600;
    color: var(--ink-soft);
  }
  .hero-portrait-card {
    padding: 24px 24px 26px;
    background: var(--surface-portrait-gradient);
  }
  html[data-theme="dark"] .hero-portrait-card {
    box-shadow: var(--shadow-polaroid);
  }
  .portrait-sticker {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    margin-bottom: 14px;
    padding: 6px 16px;
    border-radius: 999px;
    background: var(--sun-tint);
    border: 1.5px solid rgba(206, 158, 48, 0.36);
    font-family: var(--font-hand);
    font-size: 1.25rem;
    font-weight: 700;
    color: var(--tag-sun-ink);
    box-shadow: var(--shadow-sticker);
  }
  .hero-photo {
    overflow: hidden;
    border-radius: 20px;
    border: 4px solid var(--frame-border);
    box-shadow: 0 10px 26px rgba(18, 24, 38, 0.18);
    position: relative;
    aspect-ratio: 4 / 4.6;
  }
  .hero-photo:hover img {
    transform: scale(1.03);
  }
  .services-grid,
  .works-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    margin-top: 32px;
    gap: 24px;
  }
  .service-card {
    padding: 28px 26px;
    overflow: hidden;
  }
  .service-icon-wrap {
    width: 54px;
    height: 54px;
    border-radius: 16px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 18px;
    border: 1.5px solid var(--border-paper-strong);
    box-shadow: 0 6px 14px rgba(24, 32, 48, 0.1);
  }
  .work-card {
    overflow: hidden;
    display: flex;
    flex-direction: column;
    cursor: pointer;
  }
  .work-thumb {
    height: 208px;
    margin: 12px 12px 0;
    border-radius: 18px;
    overflow: hidden;
    position: relative;
    border: 2px solid var(--frame-border);
    box-shadow: inset 0 0 0 1px rgba(96, 76, 50, 0.12);
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .work-card:hover .work-thumb img {
    transform: scale(1.05);
  }
  .work-body {
    padding: 20px 22px 24px;
    flex: 1;
    display: flex;
    flex-direction: column;
  }
  .work-emoji-badge {
    position: absolute;
    bottom: 12px;
    right: 12px;
    padding: 6px 12px;
    border-radius: 999px;
    background: var(--surface-paper-solid);
    border: 1.5px solid var(--border-wood);
    font-size: 1.2rem;
    box-shadow: var(--shadow-sticker);
  }
  .work-journal-hint {
    margin-top: 14px;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-family: var(--font-hand);
    font-size: 1.18rem;
    font-weight: 700;
    color: var(--ink-wood);
    opacity: 0.88;
    transition: transform 0.25s ease, opacity 0.25s ease;
  }
  .work-card:hover .work-journal-hint {
    transform: translateX(4px);
    opacity: 1;
  }

  /* CTA Scenic Postcard Frame Layout */
  .cta-box {
    padding: 40px;
    overflow: hidden;
    background: var(--surface-cta-home);
  }
  .cta-painting-bg {
    position: absolute;
    inset: 0;
    background-image: url('/illustrations/meadow-hero.jpg');
    background-size: cover;
    background-position: center 55%;
    opacity: var(--cta-painting-opacity);
    pointer-events: none;
    z-index: 0;
  }
  .cta-split {
    position: relative;
    z-index: 2;
    display: grid;
    grid-template-columns: 1.18fr 0.82fr;
    gap: 32px;
    align-items: center;
  }
  .cta-scenic-window {
    position: relative;
    border-radius: 20px;
    overflow: hidden;
    aspect-ratio: 16 / 10.5;
    border: 4px solid var(--frame-border);
    box-shadow: var(--shadow-float);
    transform: rotate(1.5deg);
    transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1);
  }
  .cta-scenic-window:hover {
    transform: rotate(0deg) scale(1.02);
  }
  .cta-scenic-caption {
    position: absolute;
    bottom: 10px;
    left: 12px;
    padding: 4px 12px;
    border-radius: 999px;
    background: var(--surface-paper);
    backdrop-filter: blur(6px);
    border: 1px solid var(--border-paper-strong);
    font-family: var(--font-hand);
    font-size: 1.05rem;
    font-weight: 700;
    color: var(--ink-main);
  }

  @media (max-width: 980px) {
    .home-grid,
    .services-grid,
    .works-grid,
    .cta-split {
      grid-template-columns: 1fr;
    }
    .hero-portrait-card {
      max-width: 480px;
      margin: 0 auto;
    }
    .cta-box {
      padding: 32px 24px;
    }
    .cta-scenic-window {
      transform: none;
    }
  }
  @media (max-width: 560px) {
    .stats-grid {
      grid-template-columns: 1fr;
    }
  }
`

function ServiceIllustration({ index }) {
  if (index === 0) {
    return (
      <svg width="30" height="30" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <rect x="4" y="6" width="24" height="18" rx="4" fill="#FFFDF7" stroke="#487A52" strokeWidth="1.8" />
        <circle cx="8.5" cy="10" r="1.2" fill="#E89278" />
        <circle cx="12" cy="10" r="1.2" fill="#F2C14E" />
        <path d="M9 19C12 14 16 14 19 17L23 13" stroke="#5E9A57" strokeWidth="2" strokeLinecap="round" />
      </svg>
    )
  }
  if (index === 1) {
    return (
      <svg width="30" height="30" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <circle cx="13" cy="14" r="6" fill="#FFFDF7" stroke="#A65E46" strokeWidth="1.8" />
        <circle cx="13" cy="14" r="2.2" fill="#F0A083" />
        <circle cx="22" cy="20" r="4.5" fill="#FFFDF7" stroke="#4A7754" strokeWidth="1.8" />
        <path d="M13 6V8M13 20V22M5 14H7M19 14H21" stroke="#A65E46" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    )
  }
  return (
    <svg width="30" height="30" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M6 15L16 7L26 15V25H6V15Z" fill="#FFFDF7" stroke="#336885" strokeWidth="1.8" strokeLinejoin="round" />
      <rect x="13" y="18" width="6" height="7" rx="1.5" fill="#F2C14E" stroke="#336885" strokeWidth="1.5" />
      <path d="M23 7L24 9.5L26.5 10.5L24 11.5L23 14L22 11.5L19.5 10.5L22 9.5L23 7Z" fill="#F2C14E" />
    </svg>
  )
}

const services = [
  {
    title: 'Frontend',
    desc: 'Fast, clear interfaces with a stronger visual identity and polished user experience.',
    tint: 'var(--surface-card-tint-sun)',
    iconBg: 'var(--sun-tint)',
  },
  {
    title: 'Backend',
    desc: 'Reliable APIs, business logic, and clean system architecture for real-world products.',
    tint: 'var(--surface-card-tint-peach)',
    iconBg: 'var(--peach-tint)',
  },
  {
    title: 'Portfolio Site',
    desc: 'Bold personal or business websites that feel memorable, expressive, and high-impact.',
    tint: 'var(--surface-card-tint-sky)',
    iconBg: 'var(--sky-tint)',
  },
]

export default function Home() {
  useReveal()
  const shouldReduceMotion = useReducedMotion()
  const [selectedProject, setSelectedProject] = useState(null)

  return (
    <div>
      <style>{css}</style>

      <section className="page-section page-hero home-hero-section">
        <div className="page-shell home-grid">
          <div>
            <div className="eyebrow sun reveal">Fullstack Web Developer</div>
            <AnimatedHeroTitle
              text="Hi, I'm Risky — a fullstack developer building bold digital products."
              highlightWords={['risky', 'bold']}
              style={{ marginTop: 20 }}
            />
            <p className="body-text muted reveal delay-2" style={{ marginTop: 20 }}>
              I focus on websites and web applications that feel clear, functional, and tactile. From frontend to backend, everything is built with structure and purpose.
            </p>
            <div className="hero-actions reveal delay-3">
              <Link to="/portfolio" className="sticker-btn">View Work →</Link>
              <Link to="/contact" className="sticker-btn-outline">Contact Me</Link>
            </div>
            <div className="hero-tags reveal delay-4">
              <span className="tag sun">React</span>
              <span className="tag peach">Laravel</span>
              <span className="tag leaf">Node.js</span>
              <span className="tag sky">Vue.js</span>
            </div>
            <div className="stats-grid reveal delay-4">
              <div className="ghibli-card stat-box">
                <div className="stat-number">2+</div>
                <p className="stat-label">Selected projects</p>
              </div>
              <div className="ghibli-card stat-box">
                <div className="stat-number">6+</div>
                <p className="stat-label">Core stack</p>
              </div>
              <div className="ghibli-card stat-box">
                <div className="stat-number">24h</div>
                <p className="stat-label">Typical response</p>
              </div>
            </div>
          </div>

          <motion.div
            animate={shouldReduceMotion ? undefined : { y: [0, -7, 0] }}
            transition={shouldReduceMotion ? undefined : { duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
            className="reveal-right"
          >
            <TiltCard className="hero-portrait-card ghibli-card" maxTilt={5.5} baseRotate={1.4}>
              <div className="washi-tape" />
              <BotanicalSprig style={{ position: 'absolute', top: 10, right: 12 }} />
              <div className="portrait-sticker">✦ Fullstack Builder</div>
              <div className="hero-photo">
                <SafeImage src="/photo/Gemini_Generated_Image_9pq8wq9pq8wq9pq8.png" alt="Risky Januar" />
              </div>
              <div style={{ marginTop: 18, position: 'relative' }}>
                <span className="tag leaf">Fullstack Developer</span>
                <p className="body-text" style={{ marginTop: 12, fontWeight: 600, color: 'var(--ink-main)', fontSize: '0.98rem' }}>
                  Building sharp interfaces, reliable APIs, and systems ready for practical use.
                </p>
                <BotanicalSprig flip style={{ position: 'absolute', bottom: -8, right: -6, opacity: 0.85 }} />
              </div>
            </TiltCard>
          </motion.div>
        </div>
      </section>

      {/* Interactive Meadow Horizon: Click the Windmill or Lantern for Easter Eggs! */}
      <MeadowHorizon variant="day" showWindmill={true} fadeToCanvas={true} />

      <section className="page-section">
        <div className="page-shell">
          <div className="eyebrow peach reveal">Services</div>
          <h2 className="section-title reveal delay-1" style={{ marginTop: 16 }}>What I can help you build</h2>
          <div className="services-grid">
            {services.map((service, index) => (
              <TiltCard
                key={service.title}
                className={`ghibli-card service-card reveal delay-${index + 1}`}
                style={{ background: service.tint }}
                maxTilt={4.5}
              >
                <div className="service-icon-wrap" style={{ background: service.iconBg }}>
                  <ServiceIllustration index={index} />
                </div>
                <h3 className="card-title">{service.title}</h3>
                <p className="body-text" style={{ marginTop: 12 }}>{service.desc}</p>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="page-shell">
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 16, alignItems: 'end', flexWrap: 'wrap' }}>
            <div>
              <div className="eyebrow sky reveal">Selected Work</div>
              <h2 className="section-title reveal delay-1" style={{ marginTop: 16 }}>Projects I&apos;ve built</h2>
            </div>
            <Link to="/portfolio" className="sticker-btn-outline reveal delay-2">All Projects ↗</Link>
          </div>

          <div className="works-grid">
            {PROJECTS_DATA.map((work, index) => (
              <TiltCard
                key={work.id}
                className={`wood-card work-card reveal delay-${index + 1}`}
                maxTilt={5}
                role="button"
                tabIndex={0}
                aria-label={`Open build journal for ${work.title}`}
                onClick={() => setSelectedProject(work)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    setSelectedProject(work)
                  }
                }}
              >
                <div className="work-thumb">
                  {work.image ? (
                    <SafeImage src={work.image} alt={work.title} loading="lazy" />
                  ) : (
                    <>
                      <SafeImage src={work.fallbackArt} alt={work.title} loading="lazy" />
                      <span className="work-emoji-badge" aria-hidden="true">{work.emoji}</span>
                    </>
                  )}
                </div>
                <div className="work-body">
                  <h3 className="card-title" style={{ color: 'var(--ink-wood)' }}>{work.title}</h3>
                  <p className="body-text" style={{ marginTop: 10, color: 'var(--ink-wood-soft)', flex: 1 }}>
                    {work.homeDesc}
                  </p>
                  <div className="hero-tags" style={{ marginTop: 16 }}>
                    {work.homeTags.map((tag, tagIndex) => (
                      <span
                        key={tag}
                        className={`tag ${tagIndex % 3 === 0 ? 'sun' : tagIndex % 3 === 1 ? 'peach' : 'sky'}`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="work-journal-hint">
                    <span>📖 Read Build Journal →</span>
                  </div>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="page-shell">
          <div className="ghibli-card cta-box reveal">
            <div className="cta-painting-bg" aria-hidden="true" />
            <div className="cta-split">
              <div>
                <div className="eyebrow leaf">Start a Project</div>
                <h2 className="section-title" style={{ marginTop: 18 }}>
                  Need a website that feels bold and still stays solid?
                </h2>
                <p className="body-text" style={{ marginTop: 14, color: 'var(--ink-main)', fontWeight: 600 }}>
                  I can help design and build a web experience that feels sharp, expressive, and still highly usable.
                </p>
                <div className="hero-actions">
                  <Link to="/contact" className="sticker-btn">Contact Me</Link>
                  <Link to="/about" className="sticker-btn-outline">About Me</Link>
                </div>
              </div>

              <div className="cta-scenic-window" aria-hidden="true">
                <SafeImage src="/illustrations/meadow-hero.jpg" alt="" loading="lazy" />
                <span className="cta-scenic-caption">✦ Handcrafted Web Experiences</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  )
}
