import { FACE, FACE_PHOTO } from '../config/face'
import { useImageSize } from '../hooks/useImageSize'

/*
  Menaruh foto full-body di dalam frame supaya MUKA jatuh persis di titik `anchor`
  dan lebarnya = `faceW` (semua dalam % dari frame). Rasio foto dibaca otomatis,
  lalu posisinya dijepit supaya foto selalu menutup frame (tidak ada celah kosong).

  Parent harus position: relative + overflow: hidden.
  frameRatio = tinggi / lebar frame (4:5 => 1.25).
*/
export default function FacePortrait({
  faceW = 34,
  anchor = { x: 50, y: 40 },
  frameRatio = 1.25,
  alt = '',
  className = '',
}) {
  const size = useImageSize(FACE_PHOTO)
  const a = size ? size.h / size.w : 1.5 // tinggi / lebar foto

  const frameH = 100 * frameRatio
  const photoW = Math.max((faceW / FACE.w) * 100, 100, frameH / a)
  const photoH = photoW * a

  let left = anchor.x - (FACE.x / 100) * photoW
  let top = (anchor.y / 100) * frameH - (FACE.y / 100) * photoH
  left = Math.min(0, Math.max(100 - photoW, left))
  top = Math.min(0, Math.max(frameH - photoH, top))

  return (
    <img
      className={className}
      src={FACE_PHOTO}
      alt={alt}
      draggable="false"
      decoding="async"
      style={{
        position: 'absolute',
        left: `${left}%`,
        top: `${(top / frameH) * 100}%`,
        width: `${photoW}%`,
        height: 'auto',
        maxWidth: 'none',
        pointerEvents: 'none',
      }}
    />
  )
}
