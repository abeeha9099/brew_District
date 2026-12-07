import { images, srcFor, srcSetFor } from '../../data/images'

/** Transparent product cut out, sized by its intrinsic ratio. */
export function Cutout({ name, alt, sizes, priority = false, className = '' }) {
  const meta = images[name]
  if (!meta) return null
  return (
    <img
      src={srcFor(name, 800)}
      srcSet={srcSetFor(name)}
      sizes={sizes}
      width={meta.w}
      height={meta.h}
      alt={alt}
      draggable={false}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={priority ? 'high' : 'auto'}
      className={`object-contain ${className}`}
    />
  )
}
