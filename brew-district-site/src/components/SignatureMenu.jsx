import { m } from 'framer-motion'
import { featuredProducts, formatPrice } from '../data/menu'
import Button from './ui/Button'
import { Cutout } from './ui/SmartImage'
import { EASE, POP } from './ui/motion'

/**
 * Where each cut out sits on its beige well. Every product stands on the
 * same floor near the bottom; the top of the box runs above the well so
 * tall glasses break out of it instead of sitting inside a picture.
 */
const FIT = {
  'cut-iced-americano': 'inset-x-[14%] -top-[24%] bottom-[7%]',
  'cut-spanish-latte': 'inset-x-[3%] -top-[18%] bottom-[7%]',
  'cut-matcha-latte': 'inset-x-[10%] -top-[22%] bottom-[7%]',
  'cut-cinnamon-bun': 'inset-x-[1%] -top-[6%] bottom-[9%]',
}

const CARD = {
  hidden: { opacity: 0, y: 32 },
  show: (i) => ({ opacity: 1, y: 0, transition: { duration: 0.8, delay: i * 0.08, ease: EASE } }),
}

function ProductCard({ product, index, onOpenMenu }) {
  return (
    <m.li
      className="group flex flex-col rounded-[0.75rem] bg-paper p-1.5 text-espresso sm:p-2 lg:p-[0.7vw] 2xl:p-2.5"
      variants={CARD}
      custom={index}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
    >
      <div className="relative aspect-[289/287] rounded-[0.5rem] bg-oat">
        <m.div
          variants={POP}
          custom={0.25 + index * 0.1}
          className={`absolute flex origin-bottom items-end justify-center ${FIT[product.image] ?? 'inset-[8%]'}`}
        >
          <Cutout
            name={product.image}
            alt={product.alt}
            sizes="(min-width: 1024px) 22vw, 48vw"
            className="h-full w-full object-bottom drop-shadow-[0_18px_18px_rgba(36,24,18,0.22)] transition-transform duration-700 ease-[var(--ease-editorial)] group-hover:-translate-y-2 group-hover:scale-[1.03]"
          />
        </m.div>
      </div>
      <div className="flex items-baseline justify-between gap-2 px-1 pt-3 pb-2.5 sm:px-1.5 lg:pt-[1.45vw] lg:pb-[1.05vw] 2xl:pt-5 2xl:pb-4">
        <h3 className="font-condensed text-[1.05rem] leading-tight font-medium sm:text-xl lg:text-[min(1.6vw,1.45rem)]">
          {product.name}
        </h3>
        <span className="shrink-0 font-mono text-[0.75rem] tabular sm:text-sm lg:text-[min(1.2vw,1.1rem)]">{formatPrice(product.price)}</span>
      </div>
      <button
        type="button"
        onClick={() => onOpenMenu(product.category)}
        className="mt-auto rounded-[3px] bg-roast py-2 text-[0.625rem] font-extrabold tracking-[0.08em] text-cream uppercase transition-colors duration-300 hover:bg-caramel-deep sm:text-[0.6875rem] lg:py-[0.65vw] 2xl:py-2.5"
      >
        See in Menu<span className="sr-only">: {product.name}</span>
      </button>
    </m.li>
  )
}

export default function SignatureMenu({ onOpenMenu }) {
  return (
    <section id="menu" aria-labelledby="menu-title" className="bg-espresso text-cream">
      <div className="shell pt-14 pb-14 lg:pt-[6.2vw] lg:pb-[6.4vw] 2xl:pt-22 2xl:pb-24">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <h2 id="menu-title" className="display text-[clamp(2.5rem,10vw,4rem)] leading-[0.95] lg:text-[min(5.05vw,4.55rem)]">
            Our Signature Menu
          </h2>
          <Button variant="light" onClick={() => onOpenMenu()} className="self-start sm:self-auto">
            View Full Menu
          </Button>
        </div>

        {/* Extra room above the cards for the products that rise out of them */}
        <ul className="mt-16 grid grid-cols-2 gap-x-2.5 gap-y-14 sm:mt-20 sm:gap-x-4 sm:gap-y-20 lg:mt-[6.4vw] lg:grid-cols-4 lg:gap-[1.4vw] 2xl:mt-24 2xl:gap-5">
          {featuredProducts.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} onOpenMenu={onOpenMenu} />
          ))}
        </ul>
      </div>
    </section>
  )
}
