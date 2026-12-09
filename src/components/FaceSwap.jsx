import { useEffect, useRef, useState } from 'react'
import FacePortrait from './FacePortrait'

/* =====================================================================
   Hero "unmask": Spider-Man <-> foto Iky.

   Transisinya bukan oval yang ditempel di atas topeng, tapi POTONG-GESER:
   frame dipotong jadi 6 strip diagonal. Strip genap meluncur ke atas, strip
   ganjil ke bawah, bergiliran dari kiri ke kanan, dengan garis jahitan (seam)
   tinta + glitch merah/cyan. Kepala Iky ditaruh di titik yang sama dengan kepala
   Spider-Man, jadi saat strip bergeser, kepalanya terlihat "berubah di tempat".

   Kalau posisi kepala kurang pas: buka halaman dengan ?calib
   (mis. http://localhost:5180/?calib), geser lingkaran ke tengah topeng,
   atur lebar dengan tombol, lalu salin angkanya ke HERO_SLOT di bawah.
   ===================================================================== */
const HERO_SRC = '/photo/spidey.png'
const HERO_POSITION = '48.9% 50%' // bagian gambar 16:9 yang dipertahankan di kotak 4:5
const HERO_SLOT = { x: 50, y: 36.8, w: 33 } // pusat & lebar kepala, dalam % dari kotak yang tampil
const RATIO = 1.25 // tinggi / lebar kotak (4:5)

const STRIPS = 6
const SLANT = 7
const clips = Array.from({ length: STRIPS }, (_, i) => {
  const a = i === 0 ? -20 : (i * 100) / STRIPS
  const b = i === STRIPS - 1 ? 120 : ((i + 1) * 100) / STRIPS + 0.4
  return `polygon(${a + SLANT}% 0%, ${b + SLANT}% 0%, ${b - SLANT}% 100%, ${a - SLANT}% 100%)`
})
const seams = Array.from({ length: STRIPS - 1 }, (_, i) => ((i + 1) * 100) / STRIPS)

const css = `
  .fs {
    position: relative; display: block;
    width: 100%; aspect-ratio: 4 / 5;
    overflow: hidden;
    background: #000;
    user-select: none; -webkit-user-select: none;
    -webkit-tap-highlight-color: transparent;
    touch-action: manipulation;
  }
  .fs:focus-visible { outline: 4px solid var(--red); outline-offset: -8px; }
  .fs-stage { position: absolute; inset: 0; }
  .fs.glitch .fs-stage { animation: chroma .22s steps(1, end) 4; }

  .fs-strip { position: absolute; inset: 0; overflow: hidden; }
  .fs-track {
    position: absolute; left: 0; top: 0;
    width: 100%; height: 200%;
    transition: transform .66s cubic-bezier(.7, 0, .2, 1);
    transition-delay: calc(var(--i) * 52ms);
    will-change: transform;
  }
  .fs-track.odd { transform: translateY(-50%); }
  .fs.on .fs-track { transform: translateY(-50%); }
  .fs.on .fs-track.odd { transform: translateY(0); }
  .fs-half { position: relative; width: 100%; height: 50%; overflow: hidden; }
  .fs-img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; pointer-events: none; }
  .fs-face { position: absolute; inset: 0; background: #1a1a20; }
  .fs-face::after {
    content: ''; position: absolute; inset: 0; pointer-events: none;
    background:
      linear-gradient(180deg, transparent 45%, rgba(11, 11, 14, .82)),
      linear-gradient(200deg, rgba(232, 34, 42, .28), transparent 45%);
  }

  /* halftone cetak di atas semuanya, memudar ke tengah */
  .fs-dots {
    position: absolute; inset: 0; pointer-events: none;
    background-image: radial-gradient(rgba(0, 0, 0, .55) 22%, transparent 24%);
    background-size: 6px 6px;
    mix-blend-mode: multiply; opacity: .4;
    -webkit-mask-image: radial-gradient(circle at 50% 40%, transparent 30%, #000 100%);
            mask-image: radial-gradient(circle at 50% 40%, transparent 30%, #000 100%);
  }

  /* garis jahitan antar strip, muncul hanya selama transisi */
  .fs-seams { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; animation: fs-seams .95s steps(1, end) both; }
  .fs-seams line { vector-effect: non-scaling-stroke; stroke: var(--ink); stroke-width: 7; }
  .fs-seams line.hi { stroke: #fff; stroke-width: 2; }
  @keyframes fs-seams { 0%, 90% { opacity: 1; } 100% { opacity: 0; } }

  .fs-sfx {
    position: absolute; z-index: 5; pointer-events: none;
    transform: translate(-15%, -125%) rotate(-8deg);
    font-family: var(--font-sfx);
    font-size: clamp(2.2rem, 6vw, 3.6rem);
    letter-spacing: .04em;
    color: var(--yellow);
    -webkit-text-stroke: 3px var(--ink);
    paint-order: stroke fill;
    text-shadow: 4px 4px 0 var(--ink);
    animation: fs-sfx .9s cubic-bezier(.2, 1.5, .4, 1) both;
  }
  @keyframes fs-sfx {
    0%   { opacity: 0; scale: .2; }
    18%  { opacity: 1; scale: 1.25; }
    40%  { scale: 1; }
    80%  { opacity: 1; }
    100% { opacity: 0; translate: 0 -16px; }
  }

  .fs-hint {
    position: absolute; right: 0; bottom: 0; z-index: 4;
    max-width: 82%;
    padding: 8px 14px;
    background: var(--yellow); color: var(--ink);
    border-top: 3px solid var(--ink); border-left: 3px solid var(--ink);
    font-family: var(--font-hand); font-weight: 700; font-size: .92rem; line-height: 1.25;
    text-transform: uppercase;
    pointer-events: none;
  }
  .fs-hint .h-on { display: none; }
  .fs.on .fs-hint .h-on { display: inline; }
  .fs.on .fs-hint .h-off { display: none; }
  .fs-hint .h-tap { display: none; }
  @media (hover: none) {
    .fs-hint .h-hover { display: none; }
    .fs-hint .h-tap { display: inline; }
  }

  /* alat kalibrasi (?calib) */
  .fs-cal-mark {
    position: absolute; z-index: 8;
    translate: -50% -50%;
    aspect-ratio: 5 / 6;
    border: 3px dashed #fff; border-radius: 50%;
    box-shadow: 0 0 0 2px var(--red), inset 0 0 0 2px var(--red);
    touch-action: none; cursor: grab;
  }
  .fs-cal-mark::after { content: ''; position: absolute; left: 50%; top: 50%; width: 10px; height: 10px; translate: -50% -50%; background: var(--red); border: 2px solid #fff; border-radius: 50%; }
  .fs-cal-box {
    position: absolute; left: 8px; top: 8px; z-index: 9;
    display: grid; gap: 6px; padding: 8px 10px;
    background: var(--ink); color: #fff;
    font: 700 .78rem/1.3 ui-monospace, Consolas, monospace;
  }
  .fs-cal-row { display: flex; gap: 6px; }
  .fs-cal-box button { padding: 3px 9px; background: var(--yellow); color: var(--ink); font-weight: 700; }
`

function Calib({ slot, setSlot, boxRef }) {
  const dragging = useRef(false)
  const [copied, setCopied] = useState(false)
  const stop = (e) => e.stopPropagation()

  const move = (e) => {
    const r = boxRef.current.getBoundingClientRect()
    const x = Math.min(100, Math.max(0, ((e.clientX - r.left) / r.width) * 100))
    const y = Math.min(100, Math.max(0, ((e.clientY - r.top) / r.height) * 100))
    setSlot((s) => ({ ...s, x: Math.round(x * 10) / 10, y: Math.round(y * 10) / 10 }))
  }
  const resize = (d) => setSlot((s) => ({ ...s, w: Math.min(80, Math.max(10, Math.round((s.w + d) * 10) / 10)) }))
  const code = `{ x: ${slot.x}, y: ${slot.y}, w: ${slot.w} }`
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setTimeout(() => setCopied(false), 1400)
    } catch { /* salin manual saja */ }
  }

  return (
    <>
      <div
        className="fs-cal-mark"
        style={{ left: `${slot.x}%`, top: `${slot.y}%`, width: `${slot.w}%` }}
        onPointerDown={(e) => { e.stopPropagation(); e.currentTarget.setPointerCapture(e.pointerId); dragging.current = true }}
        onPointerMove={(e) => { if (dragging.current) move(e) }}
        onPointerUp={() => { dragging.current = false }}
        onClick={stop}
      />
      <div className="fs-cal-box" onClick={stop} onKeyDown={stop}>
        <span>HERO_SLOT = {code}</span>
        <span className="fs-cal-row">
          <button type="button" onClick={() => resize(-1)}>w -</button>
          <button type="button" onClick={() => resize(1)}>w +</button>
          <button type="button" onClick={copy}>{copied ? 'copied' : 'copy'}</button>
        </span>
        <span>drag lingkaran ke tengah topeng</span>
      </div>
    </>
  )
}

export default function FaceSwap({
  hero = HERO_SRC,
  position = HERO_POSITION,
  slot: slotProp = HERO_SLOT,
  label = 'Switch between the Spider-Man cover art and a portrait of Risky Januar',
}) {
  const calib = typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('calib')
  const boxRef = useRef(null)
  const touched = useRef(false)

  const [slot, setSlot] = useState(slotProp)
  const [hover, setHover] = useState(false)
  const [locked, setLocked] = useState(false)
  const [peek, setPeek] = useState(false)
  const [tick, setTick] = useState(0)
  const [glitch, setGlitch] = useState(false)
  const on = hover || locked || peek

  // efek tiap kali status berganti: glitch, garis jahitan, onomatope
  const prevOn = useRef(on)
  useEffect(() => {
    if (prevOn.current === on) return
    prevOn.current = on
    setTick((t) => t + 1)
    setGlitch(true)
    const id = setTimeout(() => setGlitch(false), 1000)
    return () => clearTimeout(id)
  }, [on])

  // sekali per sesi: "ngintip" sebentar supaya orang tahu ada efeknya
  useEffect(() => {
    if (calib) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let peeked = false
    let loaded = true
    try {
      peeked = !!sessionStorage.getItem('iky-peeked')
      loaded = !!sessionStorage.getItem('iky-loaded')
    } catch { /* abaikan */ }
    if (peeked) return

    const delay = loaded ? 1400 : 4300 // kalau loader masih tampil, tunggu dulu
    const t1 = setTimeout(() => {
      if (touched.current) return
      try { sessionStorage.setItem('iky-peeked', '1') } catch { /* abaikan */ }
      setPeek(true)
    }, delay)
    const t2 = setTimeout(() => setPeek(false), delay + 1600)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [calib])

  const enter = (e) => { if (e.pointerType === 'mouse') { touched.current = true; setHover(true) } }
  const leave = (e) => { if (e.pointerType === 'mouse') setHover(false) }
  const toggle = () => { touched.current = true; setPeek(false); setLocked((v) => !v) }
  const onKey = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle() } }

  const spidey = (
    <img className="fs-img" src={hero} alt="" draggable="false" decoding="async" style={{ objectPosition: position }} />
  )
  const face = (
    <div className="fs-face">
      <FacePortrait faceW={slot.w} anchor={{ x: slot.x, y: slot.y }} frameRatio={RATIO} />
    </div>
  )

  return (
    <div
      ref={boxRef}
      className={`fs${on ? ' on' : ''}${glitch ? ' glitch' : ''}`}
      role="button"
      tabIndex={0}
      aria-pressed={on}
      aria-label={label}
      onPointerEnter={enter}
      onPointerLeave={leave}
      onClick={toggle}
      onKeyDown={onKey}
    >
      <style>{css}</style>

      <div className="fs-stage" aria-hidden="true">
        {clips.map((clip, i) => {
          const odd = i % 2 === 1
          return (
            <div key={i} className="fs-strip" style={{ clipPath: clip, '--i': i }}>
              <div className={`fs-track${odd ? ' odd' : ''}`}>
                <div className="fs-half">{odd ? face : spidey}</div>
                <div className="fs-half">{odd ? spidey : face}</div>
              </div>
            </div>
          )
        })}
      </div>

      <div className="fs-dots" aria-hidden="true" />

      {tick > 0 && (
        <svg key={`seam-${tick}`} className="fs-seams" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {seams.map((x) => <line key={`a${x}`} x1={x + SLANT} y1="0" x2={x - SLANT} y2="100" />)}
          {seams.map((x) => <line key={`b${x}`} className="hi" x1={x + SLANT} y1="0" x2={x - SLANT} y2="100" />)}
        </svg>
      )}

      {tick > 0 && (
        <span key={`sfx-${tick}`} className="fs-sfx" style={{ left: `${slot.x}%`, top: `${slot.y}%` }} aria-hidden="true">
          {on ? 'THWIP!' : 'SNAP!'}
        </span>
      )}

      <span className="fs-hint" aria-hidden="true">
        <span className="h-off"><span className="h-hover">Hover</span><span className="h-tap">Tap</span> to see who’s under the mask</span>
        <span className="h-on">Plot twist: it’s just a developer.</span>
      </span>

      {calib && <Calib slot={slot} setSlot={setSlot} boxRef={boxRef} />}
    </div>
  )
}
