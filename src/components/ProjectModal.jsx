import { useEffect, useRef } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import SafeImage from './SafeImage'
import { BotanicalSprig } from './GhibliScenery'

const styles = `
  .journal-modal-backdrop {
    position: fixed;
    inset: 0;
    z-index: 2000;
    background: rgba(15, 22, 34, 0.58);
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 24px 16px;
    overflow-y: auto;
  }
  .journal-modal-sheet {
    position: relative;
    width: 100%;
    max-width: 780px;
    max-height: calc(100vh - 48px);
    overflow-y: auto;
    border-radius: var(--radius-xl);
    background: var(--surface-paper-solid);
    border: 2px solid var(--border-paper-strong);
    box-shadow: 0 28px 64px rgba(8, 12, 24, 0.48), 0 0 36px rgba(248, 196, 102, 0.14);
    padding: 26px 28px 30px;
    color: var(--ink-main);
  }
  .journal-modal-close {
    position: sticky;
    top: 0;
    float: right;
    z-index: 10;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background: var(--surface-parchment);
    border: 1.5px solid var(--border-paper-strong);
    color: var(--ink-main);
    font-size: 1.1rem;
    font-weight: 800;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    box-shadow: var(--shadow-sticker);
    transition: transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1), background-color 0.2s ease;
  }
  .journal-modal-close:hover {
    transform: scale(1.08) rotate(6deg);
    background: var(--peach-tint);
    color: var(--tag-peach-ink);
  }
  .journal-hero-frame {
    margin-top: 8px;
    height: 272px;
    border-radius: 20px;
    overflow: hidden;
    border: 3px solid var(--frame-border);
    box-shadow: var(--shadow-soft);
    position: relative;
  }
  .journal-meta-bar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 10px;
    margin-top: 20px;
  }
  .journal-notes-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 18px;
    margin-top: 22px;
  }
  .journal-note-box {
    padding: 18px 20px;
    border-radius: var(--radius-md);
    background: var(--surface-parchment);
    border: 1px solid var(--border-paper);
  }
  .journal-note-heading {
    font-family: var(--font-hand);
    font-size: 1.35rem;
    font-weight: 700;
    color: var(--meadow-deep);
    margin-bottom: 6px;
  }
  .journal-highlights-box {
    margin-top: 18px;
    padding: 20px 22px;
    border-radius: var(--radius-md);
    background: var(--surface-contact-item);
    border: 1.5px dashed var(--border-paper-strong);
  }
  .journal-highlights-list {
    list-style: none;
    display: grid;
    gap: 10px;
    margin-top: 10px;
  }
  .journal-highlights-list li {
    display: flex;
    align-items: flex-start;
    gap: 10px;
    font-size: 0.98rem;
    color: var(--ink-soft);
    line-height: 1.6;
  }
  .journal-bullet {
    color: var(--sun-gold);
    font-size: 0.95rem;
    margin-top: 3px;
    flex-shrink: 0;
  }
  .journal-footer-actions {
    margin-top: 24px;
    padding-top: 18px;
    border-top: 1px dashed var(--border-paper-strong);
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
  }
  @media (max-width: 720px) {
    .journal-modal-sheet {
      padding: 20px 18px 24px;
    }
    .journal-hero-frame {
      height: 196px;
    }
    .journal-notes-grid {
      grid-template-columns: 1fr;
    }
  }
`

export default function ProjectModal({ project, onClose }) {
  const shouldReduceMotion = useReducedMotion()
  const closeBtnRef = useRef(null)

  useEffect(() => {
    if (!project) return

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeBtnRef.current?.focus()

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [project, onClose])

  return (
    <>
      <style>{styles}</style>
      <AnimatePresence>
        {project && (
          <motion.div
            key="journal-backdrop"
            className="journal-modal-backdrop"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            role="dialog"
            aria-modal="true"
            aria-labelledby="journal-modal-title"
          >
            <motion.div
              key="journal-sheet"
              className="journal-modal-sheet"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 24, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: 16, scale: 0.96 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="washi-tape sage" />
              <BotanicalSprig style={{ position: 'absolute', top: 12, left: 16, opacity: 0.85 }} />

              <button
                ref={closeBtnRef}
                type="button"
                className="journal-modal-close"
                onClick={onClose}
                aria-label="Close project journal"
                title="Close (Esc)"
              >
                ✕
              </button>

              <div className="eyebrow sun" style={{ marginBottom: 10 }}>
                Project Build Journal
              </div>

              <div className="journal-hero-frame">
                <SafeImage
                  src={project.image || project.fallbackArt}
                  alt={project.title}
                />
              </div>

              <div className="journal-meta-bar">
                <span className="tag leaf">{project.role}</span>
                <span className="tag sky">{project.year}</span>
                {project.tags.map((tag, idx) => (
                  <span
                    key={tag}
                    className={`tag ${idx % 2 === 0 ? 'sun' : 'peach'}`}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <h2
                id="journal-modal-title"
                className="section-title"
                style={{ marginTop: 16, fontSize: 'clamp(1.65rem, 3vw, 2.25rem)' }}
              >
                {project.title}
              </h2>
              <p className="body-text" style={{ marginTop: 8 }}>
                {project.desc}
              </p>

              <div className="journal-notes-grid">
                <div className="journal-note-box">
                  <div className="journal-note-heading">✦ Problem &amp; Goal</div>
                  <p className="body-text" style={{ fontSize: '0.96rem' }}>
                    {project.challenge}
                  </p>
                </div>
                <div className="journal-note-box">
                  <div className="journal-note-heading">✦ Architecture &amp; Stack</div>
                  <p className="body-text" style={{ fontSize: '0.96rem' }}>
                    {project.architecture}
                  </p>
                </div>
              </div>

              <div className="journal-highlights-box">
                <div className="journal-note-heading">✦ Key Features &amp; Craft</div>
                <ul className="journal-highlights-list">
                  {project.highlights.map((item) => (
                    <li key={item}>
                      <span className="journal-bullet" aria-hidden="true">✦</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="journal-footer-actions">
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="sticker-btn"
                    >
                      View Live ↗
                    </a>
                  )}
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="sticker-btn-outline"
                    >
                      GitHub Repository
                    </a>
                  )}
                </div>
                <button type="button" className="sticker-btn-outline" onClick={onClose}>
                  Close Journal
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
