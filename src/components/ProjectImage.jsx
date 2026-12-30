import { useState } from 'react'
import { imageUrl } from '../sanity'

export default function ProjectImage({ project, thumbnail = false }) {
  const [failed, setFailed] = useState(false)
  const { image, title } = project
  const src = imageUrl(image, thumbnail ? 720 : 1440, thumbnail)
  if (failed || !src) return <div className="image-fallback" aria-hidden="true">S</div>
  const widths = thumbnail ? [480, 720, 1080] : [720, 1080, 1440, 1920]
  return (
    <img src={src} alt={thumbnail ? '' : (typeof image.alt === 'string' && image.alt) || title}
      srcSet={widths.map(w => imageUrl(image, w, thumbnail) + ' ' + w + 'w').join(', ')}
      sizes={thumbnail ? '(max-width: 640px) 90vw, (max-width: 960px) 44vw, 30vw' : '(max-width: 960px) 90vw, 55vw'}
      loading={thumbnail ? 'lazy' : 'eager'} decoding="async" onError={() => setFailed(true)} />
  )
}
