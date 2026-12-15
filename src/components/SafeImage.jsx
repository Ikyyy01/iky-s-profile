import { useState, useEffect, useRef } from 'react'

export default function SafeImage({ src, alt, style, ...props }) {
  const [loaded, setLoaded] = useState(false)
  const imgRef = useRef(null)

  useEffect(() => {
    if (imgRef.current && imgRef.current.complete) {
      setLoaded(true)
    }
  }, [src])

  return (
    <div
      className={`skeleton-bg ${!loaded ? 'skeleton-pulse' : ''}`}
      style={{ width: '100%', height: '100%', position: 'relative', overflow: 'hidden' }}
    >
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        onLoad={() => setLoaded(true)}
        style={{
          opacity: loaded ? 1 : 0,
          transition: 'opacity 0.4s ease-out, transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)',
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          display: 'block',
          ...style,
        }}
        {...props}
      />
    </div>
  )
}
