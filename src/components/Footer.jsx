import { Link } from 'react-router-dom'
import { MeadowHorizon } from './GhibliScenery'

const styles = `
  .sunset-footer-wrap {
    position: relative;
    margin-top: 32px;
    background: linear-gradient(
      180deg,
      rgba(250, 244, 228, 0) 0%,
      rgba(246, 198, 156, 0.38) 28%,
      rgba(229, 149, 123, 0.52) 56%,
      #354F3E 78%,
      #24382C 100%
    );
    overflow: hidden;
  }
  html[data-theme="dark"] .sunset-footer-wrap {
    background: linear-gradient(
      180deg,
      rgba(22, 30, 53, 0) 0%,
      rgba(36, 44, 78, 0.45) 30%,
      rgba(56, 48, 82, 0.55) 56%,
      #122130 78%,
      #0B1520 100%
    );
  }
  .site-footer {
    background: linear-gradient(180deg, #354F3E 0%, #22352A 100%);
    color: #FAF3E3;
    padding: 20px 24px 40px;
    position: relative;
    z-index: 3;
  }
  html[data-theme="dark"] .site-footer {
    background: linear-gradient(180deg, #122130 0%, #0B141E 100%);
  }
  .footer-shell {
    max-width: 1160px;
    margin: 0 auto;
    padding: 26px 28px;
    border-radius: var(--radius-lg);
    background: rgba(255, 250, 238, 0.08);
    border: 1px solid rgba(253, 234, 184, 0.2);
    box-shadow: 0 16px 36px rgba(12, 22, 16, 0.24);
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 20px;
    flex-wrap: wrap;
  }
  html[data-theme="dark"] .footer-shell {
    background: rgba(26, 38, 64, 0.55);
    border-color: rgba(248, 202, 110, 0.26);
    box-shadow: 0 18px 40px rgba(4, 8, 16, 0.55), 0 0 26px -6px rgba(248, 192, 96, 0.14);
  }
  .footer-brand {
    display: flex;
    align-items: center;
    gap: 14px;
  }
  .footer-emblem {
    width: 44px;
    height: 44px;
    border-radius: 50%;
    background: #FFF8E7;
    border: 2px solid rgba(242, 193, 78, 0.6);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 6px;
    box-shadow: 0 0 18px rgba(242, 193, 78, 0.28);
  }
  .footer-emblem img {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }
  .footer-logo {
    font-family: var(--font-display);
    text-decoration: none;
    font-size: 1.35rem;
    font-weight: 800;
    color: #FFFDF7;
    letter-spacing: -0.01em;
  }
  .footer-copy {
    margin-top: 4px;
    font-size: 0.94rem;
    color: rgba(250, 243, 227, 0.82);
  }
  .footer-links {
    display: flex;
    gap: 12px;
    flex-wrap: wrap;
  }
  .footer-social-btn {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 10px 18px;
    border-radius: 999px;
    text-decoration: none;
    font-family: var(--font-rounded);
    font-weight: 600;
    font-size: 0.92rem;
    border: 1.5px solid rgba(255, 253, 247, 0.85);
    box-shadow: 0 6px 16px rgba(15, 25, 19, 0.25);
    transition: transform 0.28s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.28s ease;
  }
  .footer-social-btn:hover {
    transform: translateY(-4px) rotate(-1.5deg) scale(1.03);
    box-shadow: 0 12px 24px rgba(15, 25, 19, 0.35), 0 0 18px rgba(252, 222, 134, 0.42);
  }
  .footer-social-btn.sun {
    background: #FDF0C4;
    color: #4D3710;
  }
  .footer-social-btn.sky {
    background: #DCEFF8;
    color: #1F4D66;
  }
  .footer-social-btn.peach {
    background: #FCE4DA;
    color: #743425;
  }
  html[data-theme="dark"] .footer-social-btn {
    border-color: rgba(252, 224, 162, 0.55);
  }
  html[data-theme="dark"] .footer-social-btn.sun {
    background: rgba(248, 196, 94, 0.22);
    color: #FDE7A8;
  }
  html[data-theme="dark"] .footer-social-btn.sky {
    background: rgba(126, 190, 246, 0.22);
    color: #D2EAFF;
  }
  html[data-theme="dark"] .footer-social-btn.peach {
    background: rgba(242, 162, 134, 0.22);
    color: #FDD8CC;
  }
  @media (max-width: 700px) {
    .site-footer {
      padding: 16px 16px 28px;
    }
    .footer-shell {
      padding: 20px;
    }
  }
`

function SocialIcon({ label }) {
  if (label === 'GitHub') {
    return (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.05 11.05 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.12 3.05.74.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.38-5.26 5.67.42.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
      </svg>
    )
  }
  if (label === 'LinkedIn') {
    return (
      <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19ZM8.34 17.34V10.67H6.12V17.34H8.34ZM7.23 9.76A1.29 1.29 0 1 0 7.23 7.18A1.29 1.29 0 0 0 7.23 9.76ZM17.88 17.34V13.68C17.88 11.72 16.83 10.5 15.14 10.5C13.88 10.5 13.31 11.19 13 11.68V10.67H10.78C10.81 11.3 10.78 17.34 10.78 17.34H13V13.62C13 13.42 13.02 13.22 13.09 13.08C13.25 12.68 13.62 12.27 14.24 12.27C15.05 12.27 15.66 12.88 15.66 13.79V17.34H17.88Z" />
      </svg>
    )
  }
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="3" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  )
}

const socials = [
  { label: 'GitHub', href: 'https://github.com/Ikyyy01', className: 'sun' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/muhammad-risky-januar-lubis-a3b554350/', className: 'sky' },
  { label: 'Email', href: 'mailto:riskyjanuarlbs01@gmail.com', className: 'peach' },
]

export default function Footer() {
  return (
    <>
      <style>{styles}</style>
      <div className="sunset-footer-wrap">
        <MeadowHorizon variant="sunset" showWindmill={true} />
        <footer className="site-footer">
          <div className="footer-shell">
            <div className="footer-brand">
              <div className="footer-emblem" aria-hidden="true">
                <img src="/photo/logo_RJ.png" alt="" />
              </div>
              <div>
                <Link to="/" className="footer-logo">Risky Januar</Link>
                <p className="footer-copy">© 2026 Fullstack Web Developer</p>
              </div>
            </div>
            <div className="footer-links">
              {socials.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className={`footer-social-btn ${item.className}`}
                >
                  <SocialIcon label={item.label} />
                  <span>{item.label}</span>
                </a>
              ))}
            </div>
          </div>
        </footer>
      </div>
    </>
  )
}
