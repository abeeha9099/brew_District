/** Instagram glyph (Lucide no longer ships brand icons). */
export function InstagramIcon({ className = 'size-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  )
}

/** Brew District logo mark, from the café's own listing. */
export function LogoMark({ className = 'size-9' }) {
  return (
    <img
      src="/images/brew-district-logo.webp"
      width="180"
      height="180"
      alt=""
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    />
  )
}

/** Logo mark plus the name in display caps, like the reference wordmark. */
export function Wordmark({ tone = 'accent', className = '' }) {
  const color = tone === 'accent' ? 'text-caramel-deep' : 'text-cream'
  return (
    <a href="#home" className={`flex items-center gap-2.5 ${className}`} aria-label="Brew District, back to top">
      <LogoMark className="size-8 rounded-[3px] sm:size-9 lg:size-10" />
      <span className={`display text-[1.4rem] leading-none tracking-[0.01em] whitespace-nowrap sm:text-[1.55rem] lg:text-[1.95rem] ${color}`}>Brew District</span>
    </a>
  )
}

/** Original line drawing of a cup on a saucer, in the spirit of the reference's line art. */
export function CupLineArt({ className = '' }) {
  return (
    <svg viewBox="0 0 200 160" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M50 70h86l-7 44c-2 12-12 20-24 20H81c-12 0-22-8-24-20Z" />
      <path d="M134 82c14-4 26 2 26 13s-12 18-30 17" />
      <path d="M28 138c20 9 46 13 72 13s52-4 72-13" />
      <path d="M40 134h120" />
      <path d="M78 58c-6-8 6-14 0-24" />
      <path d="M96 56c-7-10 7-16 0-30" />
      <path d="M114 58c-6-8 6-14 0-24" />
      <path d="M62 82c6 22 14 38 28 44" opacity=".55" />
    </svg>
  )
}
