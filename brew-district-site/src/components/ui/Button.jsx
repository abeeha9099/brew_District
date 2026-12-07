import { ChevronsRight } from 'lucide-react'

/**
 * Small square cornered buttons with a double chevron, as in the reference.
 * caramel-deep stands in for the reference's red accent.
 */
const VARIANTS = {
  accent: 'bg-caramel-deep text-cream hover:bg-espresso',
  dark: 'bg-espresso text-cream hover:bg-caramel-deep',
  roast: 'bg-roast text-cream hover:bg-caramel-deep',
  light: 'bg-cream text-espresso hover:bg-oat',
  outline: 'border border-espresso/35 text-espresso hover:border-espresso hover:bg-espresso hover:text-cream',
  outlineLight: 'border border-cream/40 text-cream hover:border-cream hover:bg-cream hover:text-espresso',
}

const SIZES = {
  sm: 'gap-1.5 px-3.5 py-2 text-[0.6875rem]',
  md: 'gap-2 px-5 py-3 text-xs',
}

const BASE =
  'group inline-flex items-center justify-center rounded-[3px] font-sans font-extrabold tracking-[0.08em] whitespace-nowrap uppercase transition-colors duration-300'

export default function Button({
  href,
  onClick,
  variant = 'accent',
  size = 'md',
  icon = true,
  external = false,
  className = '',
  children,
  ...rest
}) {
  const content = (
    <>
      <span>{children}</span>
      {icon && (
        <ChevronsRight
          aria-hidden="true"
          className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
          strokeWidth={2.25}
        />
      )}
      {external && <span className="sr-only">(opens in a new tab)</span>}
    </>
  )

  const classes = `${BASE} ${SIZES[size]} ${VARIANTS[variant]} ${className}`

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...rest}
      >
        {content}
      </a>
    )
  }

  return (
    <button type="button" onClick={onClick} className={classes} {...rest}>
      {content}
    </button>
  )
}
