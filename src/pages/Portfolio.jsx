import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { useReveal } from '../hooks/useReveal'
import SafeImage from '../components/SafeImage'
import TiltCard from '../components/TiltCard'
import ProjectModal from '../components/ProjectModal'
import { PROJECTS_DATA } from '../data/projectsData'
import { AnimatedHeroTitle, BotanicalSprig } from '../components/GhibliScenery'

const css = `
  .filter-row,
  .project-tags,
  .cta-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
  }
  .project-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 32px;
    margin-top: 34px;
  }
  .project-card {
    overflow: hidden;
    display: flex;
    flex-direction: column;
    position: relative;
    cursor: pointer;
    height: 100%;
  }
  /* Brass wooden nail pins in top corners for wooden signboard cards */
  .signboard-pins {
    position: absolute;
    top: 12px;
    left: 16px;
    right: 16px;
    display: flex;
    justify-content: space-between;
    pointer-events: none;
    z-index: 4;
  }
  .signboard-pin {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: radial-gradient(circle at 35% 35%, #FCE6A6, #A8763E);
    box-shadow: 0 2px 4px rgba(18, 14, 10, 0.35);
  }
  .project-thumb {
    height: 250px;
    margin: 24px 18px 0;
    border-radius: 18px;
    overflow: hidden;
    position: relative;
    border: 3px solid var(--frame-border);
    box-shadow: 0 8px 20px rgba(18, 16, 24, 0.18);
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .project-card:hover .project-thumb img {
    transform: scale(1.05);
  }
  .ongoing-badge {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    background: rgba(24, 20, 18, 0.2);
  }
  .ongoing-pill {
    padding: 10px 20px;
    border-radius: 999px;
    background: var(--surface-paper-solid);
    border: 1.5px solid var(--border-wood);
    box-shadow: var(--shadow-float);
    font-size: 1.75rem;
  }
  .project-body {
    padding: 24px 26px 28px;
    flex: 1;
    display: flex;
    flex-direction: column;
  }
  .project-arrow {
    width: 36px;
    height: 36px;
    border-radius: 50%;
    background: var(--surface-paper-solid);
    border: 1px solid var(--border-paper-strong);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 1.15rem;
    font-weight: 700;
    color: var(--meadow-deep);
    flex-shrink: 0;
    transition: transform 0.3s ease, background-color 0.25s ease;
  }
  .project-card:hover .project-arrow {
    transform: translate(2px, -2px) rotate(8deg);
    background: var(--sun-tint);
  }
  .cta-panel {
    margin-top: 44px;
    padding: 40px 36px;
    overflow: hidden;
    background: var(--surface-cta-portfolio);
  }
  @media (max-width: 900px) {
    .project-grid {
      grid-template-columns: 1fr;
    }
    .cta-panel {
      padding: 30px 22px;
    }
  }
`

export default function Portfolio() {
  const [active, setActive] = useState('all')
  const [selectedProject, setSelectedProject] = useState(null)
  const shouldReduceMotion = useReducedMotion()
  useReveal(active)

  const visible = active === 'all' ? PROJECTS_DATA : PROJECTS_DATA.filter((project) => project.cat === active)

  return (
    <div>
      <style>{css}</style>

      <section className="page-section page-hero" style={{ paddingBottom: 24 }}>
        <div className="page-shell">
          <div className="eyebrow sun reveal">Portfolio</div>
          <AnimatedHeroTitle
            text="Selected work with real execution."
            highlightWords={['selected', 'real']}
            style={{ marginTop: 20 }}
          />
          <p className="body-text muted reveal delay-2" style={{ marginTop: 20, fontWeight: 500 }}>
            Every project is crafted with clean architecture under the hood and a warm, intuitive interface on the surface — click any card to explore its build journal.
          </p>
        </div>
      </section>

      <section className="page-section" style={{ paddingTop: 24 }}>
        <div className="page-shell">
          <div className="filter-row reveal">
            {['all', 'web', 'ongoing'].map((filter) => (
              <button
                key={filter}
                type="button"
                className={active === filter ? 'sticker-btn warm' : 'sticker-btn-outline'}
                onClick={() => setActive(filter)}
                style={{ textTransform: 'capitalize' }}
              >
                {filter === 'all' ? 'All' : filter}
              </button>
            ))}
          </div>

          <div className="project-grid">
            <AnimatePresence mode="popLayout">
              {visible.map((project) => {
                const isWood = project.surface === 'wood'
                return (
                  <motion.div
                    key={project.id}
                    layout={!shouldReduceMotion}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 20, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <TiltCard
                      as="article"
                      maxTilt={5}
                      className={`${isWood ? 'wood-card' : 'ghibli-card'} project-card`}
                      onClick={() => setSelectedProject(project)}
                      role="button"
                      tabIndex={0}
                      aria-label={`Open build journal for ${project.title}`}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault()
                          setSelectedProject(project)
                        }
                      }}
                    >
                      {isWood ? (
                        <div className="signboard-pins" aria-hidden="true">
                          <span className="signboard-pin" />
                          <span className="signboard-pin" />
                        </div>
                      ) : (
                        <div className="washi-tape sage" />
                      )}

                      <div className="project-thumb">
                        {project.image ? (
                          <SafeImage src={project.image} alt={project.title} loading="lazy" />
                        ) : (
                          <>
                            <SafeImage src={project.fallbackArt} alt={project.title} loading="lazy" />
                            <div className="ongoing-badge">
                              <span className="ongoing-pill" aria-label="In Progress">🚧</span>
                            </div>
                          </>
                        )}
                      </div>

                      <div className="project-body">
                        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 16, alignItems: 'start' }}>
                          <h3 className="card-title" style={{ fontSize: '1.5rem', color: isWood ? 'var(--ink-wood)' : 'var(--ink-main)' }}>
                            {project.title}
                          </h3>
                          <span className="project-arrow" aria-hidden="true" title="Open build journal">↗</span>
                        </div>
                        <p
                          className="body-text"
                          style={{
                            marginTop: 12,
                            flex: 1,
                            color: isWood ? 'var(--ink-wood-soft)' : 'var(--ink-soft)',
                          }}
                        >
                          {project.desc}
                        </p>
                        <div className="project-tags" style={{ marginTop: 16 }}>
                          {project.tags.map((tag, tagIndex) => (
                            <span
                              key={tag}
                              className={`tag ${tagIndex % 3 === 0 ? 'sun' : tagIndex % 3 === 1 ? 'peach' : 'sky'}`}
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        <div
                          style={{ marginTop: 20, display: 'flex', gap: 10, flexWrap: 'wrap' }}
                          onClick={(e) => e.stopPropagation()}
                        >
                          <button
                            type="button"
                            className="sticker-btn warm"
                            style={{ minHeight: 42, padding: '8px 18px', fontSize: '.9rem' }}
                            onClick={() => setSelectedProject(project)}
                          >
                            📖 Build Journal
                          </button>
                          {project.github && (
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="sticker-btn-outline"
                              style={{ minHeight: 42, padding: '8px 18px', fontSize: '.9rem' }}
                            >
                              GitHub
                            </a>
                          )}
                          {project.live && (
                            <a
                              href={project.live}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="sticker-btn"
                              style={{ minHeight: 42, padding: '8px 20px', fontSize: '.9rem' }}
                            >
                              View Live
                            </a>
                          )}
                        </div>
                      </div>
                    </TiltCard>
                  </motion.div>
                )
              })}
            </AnimatePresence>
          </div>

          <div className="ghibli-card cta-panel reveal">
            <BotanicalSprig style={{ position: 'absolute', top: 16, right: 20 }} />
            <div className="eyebrow leaf">Collaboration</div>
            <h2 className="section-title" style={{ marginTop: 18 }}>
              Need a project built with care and detail?
            </h2>
            <p className="body-text" style={{ marginTop: 14, color: 'var(--ink-main)', fontWeight: 500 }}>
              I&apos;m available for freelance work and digital product collaborations.
            </p>
            <div className="cta-actions" style={{ marginTop: 22 }}>
              <Link to="/contact" className="sticker-btn">Get In Touch</Link>
              <Link to="/about" className="sticker-btn-outline">About Me</Link>
            </div>
          </div>
        </div>
      </section>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  )
}
