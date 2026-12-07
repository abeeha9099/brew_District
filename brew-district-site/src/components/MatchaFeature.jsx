import { m } from 'framer-motion'
import { formatPrice, matchaCount } from '../data/menu'
import Button from './ui/Button'
import { Cutout } from './ui/SmartImage'
import { CupLineArt } from './ui/Bits'

const EASE = [0.16, 1, 0.3, 1]
const NUMBER_WORDS = { 12: 'Twelve' }

export default function MatchaFeature({ onOpenMenu }) {
  const count = NUMBER_WORDS[matchaCount] ?? String(matchaCount)

  return (
    <section aria-labelledby="matcha-title" className="relative overflow-hidden bg-paper">
      <div className="shell grid items-center gap-10 py-20 lg:grid-cols-[46.4%_1fr] lg:gap-[5vw] lg:py-[6.9vw] 2xl:py-24">
        {/* Beige card with huge vertical words either side of the drink */}
        <m.div
          className="relative aspect-[612/602] overflow-hidden rounded-[0.7rem] bg-oat"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1, ease: EASE }}
        >
          <span
            aria-hidden="true"
            className="display text-vertical absolute top-1/2 left-[4%] -translate-y-1/2 rotate-180 text-[clamp(5.5rem,26vw,11rem)] leading-[0.8] text-espresso lg:text-[min(12.4vw,11.2rem)]"
          >
            Hot
          </span>
          <span
            aria-hidden="true"
            className="display text-vertical absolute top-1/2 right-[4%] -translate-y-1/2 text-[clamp(5.5rem,26vw,11rem)] leading-[0.8] text-espresso lg:text-[min(12.4vw,11.2rem)]"
          >
            Iced
          </span>
          <Cutout
            name="cut-matcha-tall"
            alt="A layered iced matcha latte in a clear cup"
            sizes="(min-width: 1024px) 18vw, 40vw"
            className="absolute bottom-[7%] left-1/2 h-[82%] w-auto -translate-x-1/2 drop-shadow-[0_24px_24px_rgba(36,24,18,0.25)]"
          />
        </m.div>

        <m.div
          className="relative lg:pb-[6vw]"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, delay: 0.1, ease: EASE }}
        >
          <p className="label text-caramel-deep">Ceremonial grade · Hot or iced</p>
          <h2 id="matcha-title" className="display mt-4 text-[clamp(2.8rem,12vw,4.4rem)] leading-[0.98] lg:text-[min(6.1vw,5.5rem)]">
            {count} ways
            <br />
            to drink your
            <br />
            matcha
          </h2>
          <p className="mt-6 max-w-[30rem] font-mono text-[0.8125rem] leading-[1.75] text-espresso/85">
            Every matcha latte comes hot or iced: classic, sweetened, blueberry, strawberry, mango, or dirty with a double
            shot of espresso. Prefer it blended? The same six come as matcha frappes.
          </p>
          <p className="mt-4 font-mono text-[0.75rem] text-espresso/70">
            From <span className="font-bold text-espresso">{formatPrice(980)}</span>
          </p>
          <Button onClick={() => onOpenMenu('matchas')} size="sm" className="mt-6">
            See the Matchas
          </Button>

          <CupLineArt className="pointer-events-none absolute right-0 bottom-0 hidden w-[min(13vw,11rem)] text-caramel-deep/70 lg:block" />
        </m.div>
      </div>
    </section>
  )
}
