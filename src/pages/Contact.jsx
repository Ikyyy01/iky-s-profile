import { useState } from 'react'
import { useReveal } from '../hooks/useReveal'
import SafeImage from '../components/SafeImage'
import { AnimatedHeroTitle, BotanicalSprig } from '../components/GhibliScenery'

const css = `
  .contact-grid {
    display: grid;
    grid-template-columns: 0.92fr 1.08fr;
    gap: 32px;
    align-items: start;
  }
  .meta-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    margin-top: 12px;
    gap: 20px;
  }
  .info-card,
  .form-card {
    padding: 30px 28px;
    background: var(--surface-contact-card);
  }
  .sunset-vignette {
    height: 188px;
    border-radius: 18px;
    overflow: hidden;
    margin-top: 18px;
    border: 3px solid var(--frame-border);
    box-shadow: 0 12px 26px rgba(18, 16, 26, 0.24);
    position: relative;
  }
  .info-card:hover .sunset-vignette img {
    transform: scale(1.04);
  }
  .sunset-vignette-caption {
    position: absolute;
    bottom: 10px;
    left: 12px;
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
  .contact-list {
    display: grid;
    gap: 12px;
    margin-top: 18px;
  }
  .contact-item {
    padding: 14px 16px;
    border-radius: var(--radius-md);
    background: var(--surface-contact-item);
    border: 1.5px solid var(--border-paper);
    box-shadow: 0 4px 12px rgba(16, 18, 28, 0.08);
    transition: transform 0.25s ease, border-color 0.25s ease;
  }
  .contact-item:hover {
    transform: translateX(4px);
    border-color: var(--border-paper-strong);
  }
  .contact-value {
    margin-top: 8px;
    font-weight: 700;
    color: var(--ink-main);
    word-break: break-word;
  }
  .contact-value a {
    text-decoration: none;
    border-bottom: 1.5px dashed rgba(214, 134, 102, 0.55);
    transition: color 0.2s ease, border-color 0.2s ease;
  }
  .contact-value a:hover {
    color: var(--peach-accent);
    border-color: var(--peach-accent);
  }
  .social-row {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-top: 22px;
  }
  /* Countryside Airmail Letter Top Strip */
  .letter-card {
    position: relative;
    overflow: hidden;
  }
  .letter-card::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 7px;
    background: repeating-linear-gradient(
      -45deg,
      #E58D73 0px,
      #E58D73 12px,
      var(--surface-paper-solid) 12px,
      var(--surface-paper-solid) 20px,
      #7BA888 20px,
      #7BA888 32px,
      var(--surface-paper-solid) 32px,
      var(--surface-paper-solid) 40px
    );
    opacity: 0.85;
  }
  .form-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px;
  }
  .form-label {
    display: block;
    margin-bottom: 8px;
    font-family: var(--font-rounded);
    font-size: 0.9rem;
    font-weight: 600;
    color: var(--ink-main);
  }
  .submit-btn {
    width: 100%;
    font-size: 1.04rem;
    min-height: 52px;
  }
  .field-error {
    margin-top: 6px;
    font-size: 0.85rem;
    font-weight: 700;
    color: var(--danger-berry);
  }
  .form-error {
    margin-top: 10px;
    padding: 14px 18px;
    border-radius: var(--radius-md);
    background: var(--peach-tint);
    border: 1.5px solid var(--danger-berry);
    color: var(--tag-peach-ink);
    font-weight: 700;
  }
  .toast {
    position: fixed;
    right: 24px;
    bottom: 88px;
    z-index: 800;
    padding: 16px 22px;
    border-radius: var(--radius-pill);
    background: linear-gradient(135deg, #4E8B57, #366944);
    color: #FFFDF7;
    border: 2px solid var(--border-sticker);
    box-shadow: var(--shadow-float);
    font-family: var(--font-rounded);
    font-weight: 600;
  }
  .meta-card {
    padding: 24px;
  }
  @media (max-width: 980px) {
    .contact-grid,
    .form-grid,
    .meta-grid {
      grid-template-columns: 1fr;
    }
  }
`

const contacts = [
  { label: 'Email', value: 'riskyjanuarlbs01@gmail.com', href: 'mailto:riskyjanuarlbs01@gmail.com', tagTone: 'peach' },
  { label: 'GitHub', value: 'github.com/Ikyyy01', href: 'https://github.com/Ikyyy01', tagTone: 'sun' },
  { label: 'LinkedIn', value: 'linkedin.com/in/muhammad-risky-januar-lubis-a3b554350', href: 'https://www.linkedin.com/in/muhammad-risky-januar-lubis-a3b554350/', tagTone: 'sky' },
  { label: 'Location', value: 'Indonesia', href: null, tagTone: 'leaf' },
  { label: 'Response', value: 'Usually within 24 hours', href: null, tagTone: 'sun' },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [sending, setSending] = useState(false)
  const [toast, setToast] = useState(false)
  const [error, setError] = useState('')
  const [touched, setTouched] = useState({ name: false, email: false, subject: false, message: false })
  useReveal()

  const onChange = (event) => {
    if (error) setError('')
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }))
  }

  const onBlur = (event) => {
    setTouched((current) => ({ ...current, [event.target.name]: true }))
  }

  const fieldErrors = {
    name: !form.name.trim() ? 'Name is required.' : '',
    email: !form.email.trim() ? 'Email is required.' : !/^\S+@\S+\.\S+$/.test(form.email) ? 'Enter a valid email address.' : '',
    message: !form.message.trim() ? 'Message is required.' : form.message.trim().length < 10 ? 'Message must be at least 10 characters.' : '',
  }

  const onSubmit = async (event) => {
    event.preventDefault()
    setTouched({ name: true, email: true, subject: true, message: true })
    if (fieldErrors.name || fieldErrors.email || fieldErrors.message) return
    setSending(true)
    setError('')

    try {
      const response = await fetch('https://formspree.io/f/xdavqpaw', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      })

      if (!response.ok) throw new Error('Failed to send message')

      setToast(true)
      setForm({ name: '', email: '', subject: '', message: '' })
      setTimeout(() => setToast(false), 4000)
    } catch {
      setError('Failed to send message. Please try again or contact me by email.')
    } finally {
      setSending(false)
    }
  }

  return (
    <div>
      <style>{css}</style>

      <section className="page-section page-hero" style={{ paddingBottom: 24 }}>
        <div className="page-shell">
          <div className="eyebrow peach reveal">Contact</div>
          <AnimatedHeroTitle
            text="Let's talk about your next project."
            highlightWords={['talk', 'next']}
            style={{ marginTop: 20 }}
          />
          <p className="body-text muted reveal delay-2" style={{ marginTop: 20 }}>
            Have a product idea, freelance inquiry, or collaboration in mind? Drop a note below or reach out directly — I usually reply within 24 hours.
          </p>
        </div>
      </section>

      <section className="page-section" style={{ paddingTop: 24 }}>
        <div className="page-shell contact-grid">
          <div className="ghibli-card info-card reveal">
            <div className="eyebrow sun">Reach Out</div>
            <div className="sunset-vignette" aria-hidden="true">
              <SafeImage src="/illustrations/sunset-valley.jpg" alt="" loading="lazy" />
              <span className="sunset-vignette-caption">✦ Golden Hour · Indonesia</span>
            </div>
            <div className="contact-list">
              {contacts.map((item) => (
                <div key={item.label} className="contact-item">
                  <span className={`tag ${item.tagTone}`}>{item.label}</span>
                  <div className="contact-value">
                    {item.href ? (
                      <a
                        href={item.href}
                        target={item.href.startsWith('http') ? '_blank' : undefined}
                        rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      >
                        {item.value}
                      </a>
                    ) : (
                      <span>{item.value}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
            <div className="social-row">
              <a href="https://github.com/Ikyyy01" target="_blank" rel="noopener noreferrer" className="sticker-btn-outline">GitHub</a>
              <a href="https://www.linkedin.com/in/muhammad-risky-januar-lubis-a3b554350/" target="_blank" rel="noopener noreferrer" className="sticker-btn-outline">LinkedIn</a>
              <a href="mailto:riskyjanuarlbs01@gmail.com" className="sticker-btn sunset">Email</a>
            </div>
          </div>

          <div className="ghibli-card form-card letter-card reveal delay-1">
            <BotanicalSprig style={{ position: 'absolute', top: 18, right: 18 }} />
            <div className="eyebrow peach">Send a Message</div>
            <form onSubmit={onSubmit} style={{ display: 'grid', gap: 18, marginTop: 24 }} noValidate>
              <div className="form-grid">
                <div>
                  <label className="form-label" htmlFor="name">Name</label>
                  <input
                    className={`ghibli-input${touched.name && fieldErrors.name ? ' input-error' : ''}`}
                    type="text"
                    id="name"
                    name="name"
                    value={form.name}
                    onChange={onChange}
                    onBlur={onBlur}
                    required
                  />
                  {touched.name && fieldErrors.name ? <div className="field-error">{fieldErrors.name}</div> : null}
                </div>
                <div>
                  <label className="form-label" htmlFor="email">Email</label>
                  <input
                    className={`ghibli-input${touched.email && fieldErrors.email ? ' input-error' : ''}`}
                    type="email"
                    id="email"
                    name="email"
                    value={form.email}
                    onChange={onChange}
                    onBlur={onBlur}
                    required
                  />
                  {touched.email && fieldErrors.email ? <div className="field-error">{fieldErrors.email}</div> : null}
                </div>
              </div>
              <div>
                <label className="form-label" htmlFor="subject">Subject</label>
                <input
                  className="ghibli-input"
                  type="text"
                  id="subject"
                  name="subject"
                  value={form.subject}
                  onChange={onChange}
                />
              </div>
              <div>
                <label className="form-label" htmlFor="message">Message</label>
                <textarea
                  className={`ghibli-textarea${touched.message && fieldErrors.message ? ' input-error' : ''}`}
                  id="message"
                  name="message"
                  value={form.message}
                  onChange={onChange}
                  onBlur={onBlur}
                  required
                />
                {touched.message && fieldErrors.message ? <div className="field-error">{fieldErrors.message}</div> : null}
              </div>
              <button type="submit" className="sticker-btn sunset submit-btn" disabled={sending}>
                {sending ? 'Sending...' : 'Send Message'}
              </button>
              {error ? <div className="form-error">{error}</div> : null}
            </form>
          </div>
        </div>
      </section>

      <section className="page-section" style={{ paddingTop: 16 }}>
        <div className="page-shell meta-grid reveal">
          {['WIB (UTC+7)', 'ID · EN', 'Open for Projects'].map((value, index) => (
            <div
              key={value}
              className={index === 1 ? 'wood-card meta-card' : 'ghibli-card meta-card'}
            >
              <span className={`tag ${index === 0 ? 'sun' : index === 1 ? 'peach' : 'leaf'}`}>
                {index === 0 ? 'Timezone' : index === 1 ? 'Languages' : 'Status'}
              </span>
              <div
                className="card-title"
                style={{
                  marginTop: 14,
                  fontSize: '1.45rem',
                  color: index === 1 ? 'var(--ink-wood)' : 'var(--ink-main)',
                }}
              >
                {value}
              </div>
            </div>
          ))}
        </div>
      </section>

      {toast ? <div className="toast">✦ Message sent. I&apos;ll get back to you soon.</div> : null}
    </div>
  )
}
