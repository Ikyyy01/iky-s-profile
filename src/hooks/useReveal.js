import { useEffect } from 'react'

/* Tandai elemen .reveal sebagai .visible saat masuk layar. Animasinya (potongan diagonal) ada di index.css. */
export function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal:not(.visible)')
    if (!els.length) return

    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('visible'))
      return
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return
          e.target.classList.add('visible')
          io.unobserve(e.target)
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}
