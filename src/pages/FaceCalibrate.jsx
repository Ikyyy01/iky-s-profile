import { useRef, useState } from 'react'
import { FACE, FACE_PHOTO } from '../config/face'

const css = `
  .cal-grid { display: grid; grid-template-columns: 1.2fr .8fr; gap: 32px; align-items: start; }
  .cal-card { padding: 24px; --rotation: 0deg; }
  .cal-stage { position: relative; display: inline-block; max-width: 100%; cursor: crosshair; border: var(--border-width-lg) solid var(--color-ink); border-radius: 12px; overflow: hidden; line-height: 0; background: #fff; }
  .cal-stage img { max-height: 78vh; width: auto; max-width: 100%; user-select: none; -webkit-user-drag: none; }
  .cal-mark {
    position: absolute; pointer-events: none;
    translate: -50% -50%;
    aspect-ratio: 5 / 6;
    border: 3px solid var(--color-primary);
    border-radius: 50%;
    box-shadow: 0 0 0 2px #fff, 0 0 0 5px var(--color-ink);
  }
  .cal-mark::after { content: ''; position: absolute; left: 50%; top: 50%; width: 8px; height: 8px; translate: -50% -50%; border-radius: 50%; background: var(--color-primary); border: 2px solid #fff; }
  .cal-preview { position: relative; width: 60%; margin: 16px auto; aspect-ratio: 5 / 6; overflow: hidden; border: 5px solid var(--color-ink); border-radius: 50%; box-shadow: 5px 5px 0 var(--color-ink); background: #ddd; }
  .cal-preview img { position: absolute; left: 50%; top: 50%; max-width: none; height: auto; }
  .cal-code { margin-top: 12px; padding: 14px; border: var(--border-width) solid var(--color-ink); border-radius: var(--radius-md); background: var(--color-ink); color: var(--color-secondary); font-family: var(--font-mono); font-size: .85rem; white-space: pre-wrap; word-break: break-all; }
  .cal-row { display: flex; align-items: center; gap: 12px; margin-top: 16px; font-family: var(--font-mono); font-size: .85rem; font-weight: 700; }
  .cal-row input[type=range] { flex: 1; accent-color: var(--color-primary); }
  @media (max-width: 980px) { .cal-grid { grid-template-columns: 1fr; } }
`

const round = (n) => Math.round(n * 10) / 10

export default function FaceCalibrate() {
  const params = new URLSearchParams(window.location.search)
  const src = params.get('img') || FACE_PHOTO
  const isFace = !params.get('img')

  const [f, setF] = useState(isFace ? FACE : { x: 50, y: 46, w: 50 })
  const [copied, setCopied] = useState(false)
  const imgRef = useRef(null)

  const pick = (e) => {
    const r = imgRef.current.getBoundingClientRect()
    setF((p) => ({
      ...p,
      x: round(Math.min(100, Math.max(0, ((e.clientX - r.left) / r.width) * 100))),
      y: round(Math.min(100, Math.max(0, ((e.clientY - r.top) / r.height) * 100))),
    }))
  }

  const code = isFace
    ? `export const FACE = { x: ${f.x}, y: ${f.y}, w: ${f.w} }`
    : `<FaceSwap hero="${src}" slot={{ x: ${f.x}, y: ${f.y}, w: ${f.w} }} />`

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch { /* abaikan, user bisa salin manual */ }
  }

  return (
    <div>
      <style>{css}</style>
      <section className="page-section page-hero">
        <div className="page-shell">
          <div className="eyebrow">Calibrate</div>
          <h1 className="display-title" style={{ marginTop: 20, fontSize: 'clamp(2.5rem, 6vw, 4.5rem)' }}>
            {isFace ? 'Cari posisi muka lu' : 'Cari lubang wajah hero'}
          </h1>
          <p className="body-text muted" style={{ marginTop: 16 }}>
            1) Klik tepat di <b>tengah {isFace ? 'muka lu' : 'wajah hero'}</b> pada gambar. 2) Geser slider sampai oval pas membungkus {isFace ? 'muka' : 'area wajah'}. 3) Salin kodenya.
          </p>
        </div>
      </section>

      <section className="page-section" style={{ paddingTop: 0 }}>
        <div className="page-shell cal-grid">
          <div className="brutal-card cal-card">
            <div className="cal-stage" onClick={pick}>
              <img ref={imgRef} src={src} alt="Gambar yang dikalibrasi" draggable="false" />
              <div className="cal-mark" style={{ left: `${f.x}%`, top: `${f.y}%`, width: `${f.w}%` }} />
            </div>
          </div>

          <div className="brutal-card cal-card">
            <div className="tag blue">Preview</div>
            <div className="cal-preview">
              <img
                src={src}
                alt=""
                style={{ width: `${10000 / f.w}%`, transform: `translate(-${f.x}%, -${f.y}%)` }}
              />
            </div>

            <div className="cal-row">
              <span>Lebar</span>
              <input type="range" min="4" max="80" step="0.5" value={f.w} onChange={(e) => setF((p) => ({ ...p, w: Number(e.target.value) }))} />
              <span>{f.w}%</span>
            </div>

            <div className="cal-code">{code}</div>
            <div style={{ marginTop: 16 }}>
              <button type="button" className="brutal-btn" onClick={copy}>{copied ? 'Tersalin!' : 'Salin kode'}</button>
            </div>
            <p className="body-text muted" style={{ marginTop: 14, fontSize: '.9rem' }}>
              {isFace
                ? <>Tempel ke <code>src/config/face.js</code>, lalu simpan.</>
                : <>Tempel sebagai props <code>&lt;FaceSwap /&gt;</code> di <code>Home.jsx</code>.</>}
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
