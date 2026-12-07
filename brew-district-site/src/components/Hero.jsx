import { useState } from 'react'
import { AnimatePresence, m } from 'framer-motion'
import { business } from '../data/business'
import { featuredProducts, formatPrice } from '../data/menu'
import Button from './ui/Button'
import { Cutout } from './ui/SmartImage'
import { InstagramIcon } from './ui/Bits'

const EASE = [0.16, 1, 0.3, 1]

/**
 * Where each cut out sits on the stage. Desktop values are percentages of
 * a 1440 x 861 frame, measured from the reference: the drink starts just
 * under the headline, centred a touch right of middle, and runs off the
 * bottom edge. Mobile values are percentages of the mobile stage.
 */
const PLACEMENT = {
  americano: { lg: { top: 31, w: 26 }, sm: { top: 19, w: 46 } },
  'spanish-latte': { lg: { top: 33, w: 38 }, sm: { top: 34, w: 60 } },
  'matcha-latte': { lg: { top: 31, w: 30 }, sm: { top: 28, w: 54 } },
  'cinnamon-bun': { lg: { top: 48, w: 36 }, sm: { top: 52, w: 60 } },
}

function Thumbs({ activeId, onSelect }) {
  return (
    <ul className="flex gap-[0.45vw] max-lg:flex-col max-lg:gap-2" aria-label="Choose a drink or bake">
      {featuredProducts.map((p) => {
        const isActive = p.id === activeId
        return (
          <li key={p.id}>
            <button
              type="button"
              onClick={() => onSelect(p.id)}
              aria-pressed={isActive}
              className={`relative flex size-14 items-center justify-center overflow-hidden rounded-[0.6rem] bg-espresso p-1.5 ring-offset-2 ring-offset-cream transition-[box-shadow,transform] duration-300 hover:-translate-y-0.5 lg:size-[min(5vw,4.5rem)] ${
                isActive ? 'ring-2 ring-caramel-deep' : 'ring-1 ring-espresso/20'
              }`}
            >
              <Cutout name={p.image} alt="" sizes="72px" className="h-full w-full" priority />
              <span className="sr-only">Show {p.name}</span>
            </button>
          </li>
        )
      })}
    </ul>
  )
}

export default function Hero() {
  const [activeId, setActiveId] = useState(featuredProducts[0].id)
  const product = featuredProducts.find((p) => p.id === activeId)
  const place = PLACEMENT[activeId]

  return (
    <section id="home" aria-labelledby="hero-title" className="relative overflow-hidden bg-cream pt-16 lg:pt-[5.375rem]">
      <div className="relative mx-auto flex w-full max-w-[90rem] flex-col lg:block lg:aspect-[1440/861]">
        {/* Headline across the full content width */}
        <h1
          id="hero-title"
          className="display shell pt-6 text-[clamp(3.6rem,17.4vw,6.5rem)] leading-[0.9] text-espresso lg:absolute lg:inset-x-0 lg:top-[5.2%] lg:px-[5%] lg:pt-0 lg:text-[min(11.62vw,10.46rem)] lg:leading-[0.86] lg:whitespace-nowrap 2xl:px-[5%]"
        >
          <span className="sr-only">Brew District: </span>
          <span className="block overflow-hidden pb-[0.04em]">
            <m.span
              className="block"
              initial={{ y: '105%' }}
              animate={{ y: '0%' }}
              transition={{ duration: 1.1, ease: EASE }}
            >
              What’s your brew?
            </m.span>
          </span>
        </h1>

        {/* Left: tagline and buttons */}
        <m.div
          className="shell mt-6 lg:absolute lg:top-[53%] lg:left-[5%] lg:mt-0 lg:w-[34%] lg:px-0 2xl:px-0"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35, ease: EASE }}
        >
          <p className="font-condensed text-[clamp(2.2rem,10vw,3rem)] leading-[1.08] font-medium tracking-[-0.005em] text-espresso lg:text-[min(4.55vw,4.1rem)]">
            Just Your Kind
            <br />
            Of Brew.
          </p>
          <div className="mt-6 flex flex-wrap gap-2.5 lg:mt-[2.6vw]">
            <Button href="#menu">Explore Menu</Button>
            <Button href="#visit" variant="outline">
              Visit Us
            </Button>
          </div>
        </m.div>

        {/* Right, lower: Instagram pill and the product note (sits above the stage on mobile) */}
        <m.div
          className="shell mt-7 lg:absolute lg:bottom-[6.5%] lg:left-[73.4%] lg:mt-0 lg:w-[21.6%] lg:px-0 2xl:px-0"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.55, ease: EASE }}
        >
          <a
            href={business.links.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Brew District on Instagram (opens in a new tab)"
            className="inline-flex items-center gap-2.5 rounded-full bg-espresso/[0.08] py-1.5 pr-4 pl-1.5 transition-colors hover:bg-espresso/15"
          >
            <span className="flex size-8 items-center justify-center rounded-full bg-espresso text-cream">
              <InstagramIcon className="size-4" />
            </span>
            <span className="font-mono text-[0.75rem] font-bold">{business.links.instagramHandle}</span>
          </a>

          <div aria-live="polite" className="mt-4 hidden min-h-[5.5rem] lg:block">
            <AnimatePresence mode="wait" initial={false}>
              <m.div
                key={product.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.35, ease: EASE }}
              >
                <p className="flex items-baseline justify-between gap-4 border-b border-espresso/20 pb-1.5">
                  <span className="font-condensed text-xl font-medium">{product.name}</span>
                  <span className="font-mono text-sm font-bold tabular">{formatPrice(product.price)}</span>
                </p>
                <p className="mt-2 font-mono text-[0.8125rem] leading-[1.55] text-espresso/85">{product.description}</p>
              </m.div>
            </AnimatePresence>
          </div>
        </m.div>

        {/* Stage: the product runs off the bottom edge, thumbnails choose it */}
        <div className="relative mt-4 h-[min(100vw,26rem)] lg:pointer-events-none lg:absolute lg:inset-0 lg:mt-0 lg:h-auto">
          <ProductFigure product={product} place={place} />

          <div className="shell absolute top-[3%] left-0 lg:hidden" aria-hidden="true">
            <p className="font-condensed text-lg leading-tight font-medium">{product.name}</p>
            <p className="font-mono text-sm font-bold tabular">{formatPrice(product.price)}</p>
          </div>

          <m.div
            className="absolute top-[4%] right-5 sm:right-8 lg:pointer-events-auto lg:top-[49.4%] lg:right-auto lg:left-[73.6%]"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: EASE }}
          >
            <Thumbs activeId={activeId} onSelect={setActiveId} />
          </m.div>
        </div>
      </div>
    </section>
  )
}

/** The large floating product. Kept separate so its size can follow the breakpoint. */
function ProductFigure({ product, place }) {
  return (
    <AnimatePresence mode="popLayout" initial={false}>
      <m.div
        key={product.id}
        className="hero-product absolute -translate-x-1/2"
        style={{
          '--top-sm': `${place.sm.top}%`,
          '--w-sm': `${place.sm.w}%`,
          '--top-lg': `${place.lg.top}%`,
          '--w-lg': `${place.lg.w}%`,
        }}
        initial={{ opacity: 0, y: 80 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 60 }}
        transition={{ duration: 0.75, ease: EASE }}
      >
        <Cutout
          name={product.image}
          alt={product.alt}
          sizes="(min-width: 1024px) 38vw, 70vw"
          priority
          className="h-auto w-full drop-shadow-[0_30px_35px_rgba(36,24,18,0.22)]"
        />
      </m.div>
    </AnimatePresence>
  )
}
