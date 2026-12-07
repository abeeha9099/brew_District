import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { m, useInView, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight, Clock3, Pause, Play } from 'lucide-react'
import { business } from '../data/business'
import { formatPrice, matchaCount, menu, menuItemCount } from '../data/menu'
import Button from './ui/Button'
import { Cutout } from './ui/SmartImage'
import { EASE, POP } from './ui/motion'

const dessertCount = menu.find((c) => c.id === 'desserts')?.items.length ?? 0

const FACTS = [
  { value: menuItemCount, label: 'Menu items' },
  { value: matchaCount, label: 'Matcha drinks' },
  { value: dessertCount, label: 'Desserts' },
]

/**
 * One card per menu category. Name, blurb, item count and starting price
 * come straight from the menu data. `fit` sizes the product inside the card:
 * tall glasses fill the height and rise above the frame, wide ones the width.
 */
const CARDS = [
  { id: 'bolds', image: 'cut-iced-americano', fit: 'inset-x-[11%]' },
  { id: 'lattes', image: 'cut-spanish-latte', fit: 'inset-x-[9%]' },
  { id: 'frappes', image: 'cut-frappe', fit: 'inset-x-[11%]' },
  { id: 'matchas', image: 'cut-matcha-tall', fit: 'inset-x-[11%]' },
  { id: 'desserts', image: 'cut-cinnamon-bun', fit: 'inset-x-[5%]' },
].map((card) => {
  const category = menu.find((c) => c.id === card.id)
  return {
    ...card,
    name: category.name,
    blurb: category.blurb,
    count: category.items.length,
    from: Math.min(...category.items.map((i) => i.price)),
  }
})

const N = CARDS.length
/** Three copies side by side: the view always rests on the middle one, so it can loop both ways. */
const TRACK = [...CARDS, ...CARDS, ...CARDS]
const AUTOPLAY_MS = 4500

/** Distance from one card to the next, including the gap. */
const stepOf = (track) => {
  const [a, b] = track.children
  return b ? b.getBoundingClientRect().left - a.getBoundingClientRect().left : 0
}

const wrap = (i) => ((i % N) + N) % N

function CategoryCard({ card, position, onOpenMenu }) {
  const copy = position < N || position >= 2 * N
  const shown = position - N
  return (
    <li aria-hidden={copy || undefined} className="w-[68vw] shrink-0 snap-start sm:w-[46vw] lg:w-[min(35.4vw,31.9rem)]">
      <button
        type="button"
        tabIndex={copy ? -1 : undefined}
        onClick={() => onOpenMenu(card.id)}
        aria-label={`${card.name}, ${card.count} items from ${formatPrice(card.from)}. See in menu`}
        className="group relative block aspect-[510/595] w-full rounded-[0.6rem] border border-caramel-deep/45 bg-oat text-left text-espresso transition-colors duration-300 hover:border-caramel-deep"
      >
        {/* The product sits above the caption and rises past the top edge */}
        <m.span
          variants={POP}
          custom={0.15 + Math.min(Math.max(shown, 0), 2) * 0.12}
          className={`absolute -top-[9%] bottom-[25%] flex origin-bottom items-end justify-center ${card.fit}`}
        >
          <Cutout
            name={card.image}
            alt=""
            sizes="(min-width: 1024px) 26vw, 55vw"
            className="h-full w-full object-bottom drop-shadow-[0_22px_22px_rgba(36,24,18,0.22)] transition-transform duration-700 ease-[var(--ease-editorial)] group-hover:-translate-y-2"
          />
        </m.span>

        <span className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3 border-t border-espresso/20 pt-3 lg:inset-x-5 lg:bottom-5 lg:pt-4">
          <span className="min-w-0">
            <span className="block font-condensed text-lg leading-tight font-medium lg:text-[min(1.75vw,1.6rem)]">
              {card.name}
            </span>
            <span className="mt-1 block font-mono text-[0.6875rem] text-espresso/65 lg:text-xs">{card.blurb}</span>
          </span>
          <span className="shrink-0 text-right">
            <span className="flex items-center justify-end gap-1 font-mono text-sm tabular">
              From {formatPrice(card.from)}
              <ArrowUpRight
                aria-hidden="true"
                className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={1.75}
              />
            </span>
            <span className="label mt-1 block text-espresso/60">{card.count} items</span>
          </span>
        </span>
      </button>
    </li>
  )
}

function RoundButton({ label, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-espresso/30 text-espresso transition-colors duration-300 hover:border-espresso hover:bg-espresso hover:text-cream"
    >
      {children}
      <span className="sr-only">{label}</span>
    </button>
  )
}

function CategorySlider({ onOpenMenu }) {
  const regionRef = useRef(null)
  const trackRef = useRef(null)
  const activeRef = useRef(0)
  const targetRef = useRef(null)
  const idleRef = useRef(0)
  const [active, setActive] = useState(0)
  const [playing, setPlaying] = useState(true)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const reduce = useReducedMotion()
  const inView = useInView(regionRef, { amount: 0.5 })
  const autoplay = playing && !reduce

  // Start on the middle copy, and stay on the same card when the layout changes size.
  useLayoutEffect(() => {
    const track = trackRef.current
    const align = () => {
      track.scrollLeft = (N + activeRef.current) * stepOf(track)
    }
    align()
    const ro = new ResizeObserver(align)
    ro.observe(track)
    return () => ro.disconnect()
  }, [])

  // Once scrolling stops, jump to the same card in the middle copy. The copies are identical, so nothing visibly moves.
  const recenter = useCallback(() => {
    const track = trackRef.current
    const step = stepOf(track)
    if (!step) return
    const span = N * step
    if (track.scrollLeft < span - step / 2) track.scrollLeft += span
    else if (track.scrollLeft > 2 * span - step / 2) track.scrollLeft -= span
  }, [])

  const onScroll = () => {
    const track = trackRef.current
    const step = stepOf(track)
    if (!step) return
    const i = wrap(Math.round(track.scrollLeft / step))
    activeRef.current = i
    setActive(i)
    clearTimeout(idleRef.current)
    idleRef.current = setTimeout(() => {
      targetRef.current = null
      recenter()
    }, 140)
  }

  useEffect(() => () => clearTimeout(idleRef.current), [])

  const go = useCallback(
    (dir) => {
      const track = trackRef.current
      const step = stepOf(track)
      if (!step) return
      let to = (targetRef.current ?? Math.round(track.scrollLeft / step)) + dir
      if (to < N || to >= 2 * N) {
        const shift = to < N ? N : -N
        track.scrollTo({ left: track.scrollLeft + shift * step, behavior: 'auto' })
        to += shift
      }
      targetRef.current = to
      track.scrollTo({ left: to * step, behavior: reduce ? 'auto' : 'smooth' })
    },
    [reduce],
  )

  // Slow autoplay while the slider is on screen and nobody is pointing at it or using it.
  useEffect(() => {
    if (!autoplay || !inView || hovered || focused) return
    const id = setInterval(() => go(1), AUTOPLAY_MS)
    return () => clearInterval(id)
  }, [autoplay, inView, hovered, focused, go])

  const step = (dir) => {
    setPlaying(false)
    go(dir)
  }

  return (
    <div
      ref={regionRef}
      role="region"
      aria-roledescription="carousel"
      aria-label="Menu categories"
      onPointerEnter={(e) => e.pointerType === 'mouse' && setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setFocused(false)}
    >
      <m.ul
        ref={trackRef}
        onScroll={onScroll}
        onPointerDown={() => setPlaying(false)}
        onWheel={(e) => Math.abs(e.deltaX) > Math.abs(e.deltaY) && setPlaying(false)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.35 }}
        className="no-scrollbar flex snap-x snap-mandatory scroll-pl-5 gap-3 overflow-x-auto overscroll-x-contain pt-10 pb-1 pl-5 sm:scroll-pl-8 sm:pl-8 lg:scroll-pl-0 lg:gap-[1.2vw] lg:pt-[4.4vw] lg:pl-0 2xl:gap-4 2xl:pt-16"
      >
        {TRACK.map((card, position) => (
          <CategoryCard key={position} card={card} position={position} onOpenMenu={onOpenMenu} />
        ))}
      </m.ul>

      <div className="mt-6 flex items-center gap-2.5 px-5 sm:px-8 lg:mt-[1.8vw] lg:w-[min(35.4vw,31.9rem)] lg:px-0 2xl:mt-7">
        <RoundButton label="Previous category" onClick={() => step(-1)}>
          <ArrowLeft aria-hidden="true" className="size-4" strokeWidth={2} />
        </RoundButton>
        <RoundButton label="Next category" onClick={() => step(1)}>
          <ArrowRight aria-hidden="true" className="size-4" strokeWidth={2} />
        </RoundButton>

        <p className="ml-2 font-mono text-xs tabular" aria-live={autoplay ? 'off' : 'polite'}>
          <span aria-hidden="true">
            {String(active + 1).padStart(2, '0')} / {String(N).padStart(2, '0')}
          </span>
          <span className="sr-only">
            {CARDS[active].name}, {active + 1} of {N}
          </span>
        </p>

        <span aria-hidden="true" className="ml-2 flex flex-1 gap-1">
          {CARDS.map((card, i) => (
            <span
              key={card.id}
              className={`h-[3px] flex-1 rounded-full transition-colors duration-500 ${i === active ? 'bg-caramel-deep' : 'bg-espresso/15'}`}
            />
          ))}
        </span>

        {!reduce && (
          <RoundButton label={playing ? 'Pause autoplay' : 'Resume autoplay'} onClick={() => setPlaying((p) => !p)}>
            {playing ? (
              <Pause aria-hidden="true" className="size-3.5" strokeWidth={2} />
            ) : (
              <Play aria-hidden="true" className="size-3.5" strokeWidth={2} />
            )}
          </RoundButton>
        )}
      </div>
    </div>
  )
}

export default function Story({ onOpenMenu }) {
  return (
    <section id="story" aria-labelledby="story-title" className="overflow-hidden bg-paper">
      <div className="relative mx-auto max-w-[90rem] pb-20 lg:flex lg:items-center lg:py-[8vw] 2xl:py-28">
        <div className="shell pt-20 lg:w-[47.5%] lg:max-w-none lg:shrink-0 lg:pt-0 lg:pr-0">
          <m.div
            className="lg:w-[36vw] lg:max-w-[32.5rem]"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, ease: EASE }}
          >
            <h2 id="story-title" className="display text-[clamp(2.3rem,9vw,3.3rem)] leading-[1] lg:text-[min(3.65vw,3.3rem)]">
              Great coffee isn’t an accident. It’s a craft.
            </h2>

            <p className="mt-6 max-w-[29rem] font-mono text-[0.8125rem] leading-[1.75] text-espresso/85">
              A coffee bar on the first floor of Mall of Gujranwala, in D Block. Espresso classics and a hand brewed V60,
              frappes, fruit sparklers and a dessert counter.
            </p>

            <dl className="mt-8 grid max-w-[29rem] grid-cols-3 border-y border-espresso/15">
              {FACTS.map((f, i) => (
                <div key={f.label} className={`py-4 ${i > 0 ? 'border-l border-espresso/15 pl-4 sm:pl-5' : ''}`}>
                  <dt className="sr-only">{f.label}</dt>
                  <dd className="display text-[2.4rem] leading-none text-espresso tabular lg:text-[min(3vw,2.75rem)]">{f.value}</dd>
                  <dd aria-hidden="true" className="label mt-2 text-espresso/65">
                    {f.label}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-[3px] border border-espresso/30 px-3 py-[0.45rem] font-mono text-[0.75rem] tabular">
                <Clock3 aria-hidden="true" className="size-3.5" strokeWidth={1.75} />
                Open {business.hours.display}
              </span>
              <Button variant="dark" size="sm" href={business.links.instagram} external>
                Follow on Instagram
              </Button>
            </div>
          </m.div>
        </div>

        {/* Runs to the right edge of the window, so the next card always peeks in */}
        <div className="mt-6 lg:mt-0 lg:-mr-[max(0px,calc((100vw_-_90rem)/2))] lg:min-w-0 lg:flex-1">
          <CategorySlider onOpenMenu={onOpenMenu} />
        </div>
      </div>
    </section>
  )
}
