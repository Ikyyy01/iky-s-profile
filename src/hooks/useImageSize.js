import { useEffect, useState } from 'react'

const cache = new Map()

/* Baca ukuran asli gambar sekali saja, dipakai bersama oleh semua komponen yang butuh rasio gambar. */
export function useImageSize(src) {
  const [size, setSize] = useState(() => cache.get(src) || null)

  useEffect(() => {
    if (size) return
    let alive = true
    const img = new Image()
    img.onload = () => {
      const s = { w: img.naturalWidth, h: img.naturalHeight }
      cache.set(src, s)
      if (alive) setSize(s)
    }
    img.src = src
    return () => { alive = false }
  }, [src, size])

  return size
}
