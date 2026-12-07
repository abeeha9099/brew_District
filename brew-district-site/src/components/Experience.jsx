import { useState } from 'react'
import { AnimatePresence, m } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { breakfastDeal, business, chessEvent } from '../data/business'

const EASE = [0.16, 1, 0.3, 1]

/**
 * Not testimonials: there are no verified reviews to quote. Each slide is a
 * fact from the café's own Instagram (sources in data/business.js).
 */
const SLIDES = [
  {
    label: chessEvent.date,
    quote: chessEvent.quote,
    meta: `${chessEvent.title}, with ${chessEvent.partner}. ${chessEvent.time}. ${chessEvent.details}`,
  },
  {
    label: `Breakfast deal · ${breakfastDeal.window}`,
    quote: `${breakfastDeal.offer} for ${breakfastDeal.price}.`,
    meta: 'For the early crowd, from opening until ten.',
  },
  {
    label: 'The question of the day',
    quote: 'Hot or cold, matcha or coffee?',
    meta: 'Every latte and matcha comes hot or iced, and the frappes are blended with ice cream.',
  },
  {
    label: 'Open late',
    quote: 'Open until 1 AM.',
    meta: `From ${business.hours.display}, for an early coffee or a late night dessert.`,
  },
]

function Arrow({ dir, onClick }) {
  const Icon = dir === 'prev' ? ChevronLeft : ChevronRight
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-cream/35 text-cream transition-colors hover:bg-cream hover:text-espresso"
    >
      <Icon aria-hidden="true" className="size-4" strokeWidth={2} />
      <span className="sr-only">{dir === 'prev' ? 'Previous' : 'Next'} slide</span>
    </button>
  )
}

export default function Experience() {
  const [[index, dir], setState] = useState([0, 1])
  const go = (step) => setState(([i]) => [(i + step + SLIDES.length) % SLIDES.length, step])
  const slide = SLIDES[index]

  return (
    <section id="experience" aria-labelledby="experience-title" className="bg-oat">
      <div className="shell py-20 lg:py-[6.2vw] 2xl:py-24">
        <m.h2
          id="experience-title"
          className="display mx-auto max-w-[19ch] text-center text-[clamp(2.3rem,9vw,3.4rem)] leading-[1] lg:text-[min(3.9vw,3.5rem)]"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.9, ease: EASE }}
        >
          Coffee, chess and late night dessert
        </m.h2>

        <m.div
          className="relative mt-10 flex min-h-[25rem] flex-col items-center justify-center overflow-hidden rounded-[1.1rem] bg-espresso px-6 py-12 text-center text-cream sm:px-20 lg:mt-[3.3vw] lg:min-h-[min(31.4vw,28.25rem)] lg:px-[9vw]"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, delay: 0.1, ease: EASE }}
          role="group"
          aria-roledescription="carousel"
          aria-label="Highlights"
        >
          <span aria-hidden="true" className="display text-[4.5rem] leading-[0.6] text-cream">
            “
          </span>

          <div aria-live="polite" className="mt-6 w-full max-w-[44rem]">
            <AnimatePresence mode="wait" initial={false} custom={dir}>
              <m.div
                key={index}
                custom={dir}
                initial={{ opacity: 0, x: dir * 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: dir * -40 }}
                transition={{ duration: 0.45, ease: EASE }}
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${SLIDES.length}`}
              >
                <p className="label text-caramel">{slide.label}</p>
                <p className="mt-5 font-mono text-[1.0625rem] leading-[1.6] font-bold sm:text-xl">{slide.quote}</p>
                <p className="mx-auto mt-4 max-w-[36rem] font-mono text-[0.8125rem] leading-[1.75] text-cream/80">{slide.meta}</p>
              </m.div>
            </AnimatePresence>
          </div>

          <div className="mt-8 flex items-center gap-4 sm:absolute sm:inset-x-[2.4vw] sm:top-1/2 sm:mt-0 sm:-translate-y-1/2 sm:justify-between sm:gap-0">
            <Arrow dir="prev" onClick={() => go(-1)} />
            <span className="font-mono text-[0.6875rem] text-cream/60 tabular sm:hidden">
              {String(index + 1).padStart(2, '0')} / {String(SLIDES.length).padStart(2, '0')}
            </span>
            <Arrow dir="next" onClick={() => go(1)} />
          </div>
          <span className="absolute bottom-5 hidden font-mono text-[0.6875rem] text-cream/60 tabular sm:block">
            {String(index + 1).padStart(2, '0')} / {String(SLIDES.length).padStart(2, '0')}
          </span>
        </m.div>
      </div>
    </section>
  )
}
