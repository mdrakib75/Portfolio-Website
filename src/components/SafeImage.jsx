import { useState } from 'react'
import { asset } from '../utils/asset'

// Shows an image from the /public folder. If the file is missing,
// it shows the "fallback" element instead of a broken image icon.
export default function SafeImage({ src, alt, className = '', fallback }) {
  const [failed, setFailed] = useState(false)

  if (!src || failed) return fallback

  return (
    <img
      src={asset(src)}
      alt={alt}
      className={className}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  )
}
