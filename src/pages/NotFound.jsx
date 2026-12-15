import { Link } from 'react-router-dom'
import { useReveal } from '../hooks/useReveal'
import { BotanicalSprig } from '../components/GhibliScenery'

export default function NotFound() {
  useReveal()

  return (
    <div style={{ minHeight: '78vh', display: 'flex', alignItems: 'center', justifyContent: 'center', paddingTop: 96 }}>
      <div className="page-shell" style={{ textAlign: 'center' }}>
        <div
          className="wood-card reveal"
          style={{
            padding: '48px 32px',
            display: 'inline-block',
            maxWidth: '500px',
            position: 'relative',
          }}
        >
          <div className="washi-tape" />
          <BotanicalSprig style={{ position: 'absolute', top: 12, right: 14 }} />
          <div className="eyebrow peach">Error 404</div>
          <h1 className="display-title" style={{ marginTop: 22, fontSize: '3.6rem', color: 'var(--ink-wood)' }}>
            LOST?
          </h1>
          <p className="body-text" style={{ marginTop: 14, fontWeight: 600, color: 'rgba(62, 42, 27, 0.85)' }}>
            The page you are looking for doesn&apos;t exist or was moved.
          </p>
          <div style={{ marginTop: 28 }}>
            <Link to="/" className="sticker-btn">Back to Home</Link>
          </div>
        </div>
      </div>
    </div>
  )
}
