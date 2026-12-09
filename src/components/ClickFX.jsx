import { useEffect } from 'react'

const WORDS = ['THWIP!', 'POW!', 'ZAP!', 'BAM!', 'WHAM!', 'SPLAT!', 'THWACK!']

// warna ledakan + warna teksnya (dipilih supaya kontras)
const STYLES = [
  { bg: '#E62429', fg: '#FFFFFF' },
  { bg: '#00E5FF', fg: '#0A0A0A' },
  { bg: '#FFE600', fg: '#0A0A0A' },
  { bg: '#2F5BFF', fg: '#FFFFFF' },
]

// bentuk bintang ledakan komik (24 titik, selang-seling luar/dalam)
const STAR = Array.from({ length: 24 }, (_, i) => {
  const ang = (i / 24) * Math.PI * 2
  const r = i % 2 === 0 ? 50 : 34
  return `${(50 + Math.cos(ang) * r).toFixed(1)}% ${(50 + Math.sin(ang) * r).toFixed(1)}%`
}).join(', ')

const css = `
  .fx-boom {
    position: fixed;
    z-index: 10002;
    pointer-events: none;
    transform: translate(-50%, -50%) rotate(var(--rot, 0deg));
    animation: fx-pop .75s cubic-bezier(.2, 1.5, .4, 1) both;
  }
  .fx-ink {
    position: absolute; inset: -10px;
    background: var(--color-ink);
    clip-path: polygon(${STAR});
  }
  .fx-body {
    position: relative;
    display: block;
    padding: 26px 40px 22px;
    background: var(--bg);
    color: var(--fg);
    font-family: var(--font-display);
    font-size: 2.1rem;
    line-height: 1;
    letter-spacing: .05em;
    white-space: nowrap;
    clip-path: polygon(${STAR});
  }
  @keyframes fx-pop {
    0%   { opacity: 0; scale: .15; }
    22%  { opacity: 1; scale: 1.3; }
    55%  { opacity: 1; scale: 1; }
    100% { opacity: 0; scale: 1.18; translate: 0 -22px; }
  }
`

export default function ClickFX() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const onClick = (e) => {
      if (!e.target.closest || !e.target.closest('a, button, .brutal-btn, .brutal-btn-outline')) return

      const word = WORDS[Math.floor(Math.random() * WORDS.length)]
      const style = STYLES[Math.floor(Math.random() * STYLES.length)]
      const rot = Math.round(Math.random() * 36 - 18)

      const el = document.createElement('div')
      el.className = 'fx-boom'
      el.setAttribute('aria-hidden', 'true')
      el.style.left = e.clientX + 'px'
      el.style.top = e.clientY + 'px'
      el.style.setProperty('--rot', rot + 'deg')
      el.style.setProperty('--bg', style.bg)
      el.style.setProperty('--fg', style.fg)

      const ink = document.createElement('span')
      ink.className = 'fx-ink'
      const body = document.createElement('span')
      body.className = 'fx-body'
      body.textContent = word
      el.append(ink, body)

      document.body.appendChild(el)
      setTimeout(() => el.remove(), 800)
    }

    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  return <style>{css}</style>
}
