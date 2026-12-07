import { useEffect, useRef, useState } from 'react'
import { m } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { business } from '../data/business'
import { useOpenStatus } from '../hooks/useOpenStatus'
import Button from './ui/Button'
import { InstagramIcon } from './ui/Bits'

const EASE = [0.16, 1, 0.3, 1]

/** Google Maps embed, mounted only when the section nears the viewport. */
function MapEmbed() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return undefined
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { rootMargin: '400px 0px' },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} className="relative h-full w-full bg-oat">
      {visible ? (
        <iframe
          title="Map showing Brew District at Mall of Gujranwala"
          src={business.links.mapEmbed}
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0 h-full w-full border-0 [filter:grayscale(0.5)_sepia(0.25)_contrast(0.95)] transition-[filter] duration-700 hover:[filter:none]"
        />
      ) : (
        <p className="absolute inset-0 flex items-center justify-center font-mono text-xs text-espresso/60">Loading map…</p>
      )}
    </div>
  )
}

function InfoBox({ label, children }) {
  return (
    <div className="rounded-[0.35rem] bg-oat px-4 py-3.5">
      <dt className="font-mono text-[0.625rem] tracking-[0.06em] text-espresso/65 uppercase">{label}</dt>
      <dd className="mt-1.5 font-mono text-[0.8125rem] leading-[1.6] text-espresso">{children}</dd>
    </div>
  )
}

export default function VisitUs() {
  const status = useOpenStatus()
  const { address, hours, links } = business

  return (
    <section id="visit" aria-labelledby="visit-title" className="bg-paper">
      <div className="shell py-20 lg:py-[6.6vw] 2xl:py-24">
        <m.div
          className="text-center"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.9, ease: EASE }}
        >
          <h2 id="visit-title" className="display text-[clamp(2.5rem,10vw,4rem)] leading-[0.98] lg:text-[min(5.6vw,5rem)]">
            Find us on the first floor
          </h2>
          <p className="mx-auto mt-4 max-w-[34rem] font-mono text-[0.8125rem] leading-[1.7] text-espresso/75">
            Already at Mall of Gujranwala? Head up to the first floor and look for D Block.
          </p>
        </m.div>

        <m.div
          className="mx-auto mt-10 max-w-[53rem] lg:mt-[3.4vw]"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, delay: 0.1, ease: EASE }}
        >
          <dl className="grid gap-3 sm:grid-cols-2">
            <InfoBox label="Address">
              <address className="not-italic">
                {address.unit}, {address.venue}
                <br />
                {address.street}, {address.city}
              </address>
            </InfoBox>
            <InfoBox label="Hours">
              <span className="flex flex-wrap items-center gap-x-3">
                <span className="font-bold tabular">{hours.display}</span>
                <span className="inline-flex items-center gap-1.5 text-espresso/75">
                  <span aria-hidden="true" className={`size-1.5 rounded-full ${status.isOpen ? 'bg-emerald-700' : 'bg-caramel-deep'}`} />
                  {status.label}
                </span>
              </span>
            </InfoBox>
            {business.phone ? (
              <InfoBox label="Phone">
                <a href={`tel:${business.phone}`} className="font-bold">
                  {business.phone}
                </a>
              </InfoBox>
            ) : (
              <InfoBox label="Delivery">
                <a href={links.foodpanda} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-bold underline decoration-espresso/30 underline-offset-4 hover:decoration-espresso">
                  Order on Foodpanda
                  <ArrowUpRight aria-hidden="true" className="size-3.5" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </InfoBox>
            )}
            <InfoBox label="Instagram">
              <a href={links.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-bold underline decoration-espresso/30 underline-offset-4 hover:decoration-espresso">
                <InstagramIcon className="size-4" />
                {links.instagramHandle}
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </InfoBox>
          </dl>

          <div className="mt-3 h-[20rem] overflow-hidden rounded-[0.35rem] sm:h-[22rem] lg:h-[min(23vw,21rem)]">
            <MapEmbed />
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            <Button variant="dark" href={links.directions} external>
              Get Directions
            </Button>
            <Button variant="outline" href={links.googleMaps} external>
              Open in Google Maps
            </Button>
          </div>
        </m.div>
      </div>
    </section>
  )
}
