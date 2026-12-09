import { Link } from 'react-router-dom'

/* Tombol miring ala logo komik. Teks di dalam <span> supaya tidak ikut miring. */
export default function Button({ to, href, variant = '', children, className = '', ...rest }) {
  const cls = `btn ${variant} ${className}`.trim()
  const inner = <span>{children}</span>

  if (to) return <Link to={to} className={cls} {...rest}>{inner}</Link>
  return <a href={href} className={cls} {...rest}>{inner}</a>
}
