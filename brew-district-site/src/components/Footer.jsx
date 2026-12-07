import { ArrowUp } from 'lucide-react'
import { business, navItems } from '../data/business'
import { Wordmark } from './ui/Bits'

function FooterHeading({ children }) {
  return <h2 className="label text-caramel">{children}</h2>
}

const linkClass = 'text-cream/75 transition-colors hover:text-cream'

export default function Footer({ onOpenMenu }) {
  const { address, hours, links } = business

  return (
    <footer className="overflow-hidden bg-espresso text-cream">
      <div className="shell grid gap-10 pt-16 pb-12 sm:grid-cols-2 lg:grid-cols-12 lg:pt-20">
        <div className="lg:col-span-5">
          <Wordmark tone="light" />
          <p className="mt-5 max-w-[24rem] font-mono text-[0.8125rem] leading-[1.7] text-cream/65">
            Specialty coffee, ceremonial grade matcha and desserts at Mall of Gujranwala. {business.signOff}
          </p>
        </div>

        <nav aria-label="Footer" className="lg:col-span-2">
          <FooterHeading>Explore</FooterHeading>
          <ul className="mt-4 space-y-2.5 font-mono text-[0.8125rem]">
            {navItems.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className={linkClass}>
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <button type="button" onClick={() => onOpenMenu()} className={linkClass}>
                Full menu
              </button>
            </li>
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <FooterHeading>Visit</FooterHeading>
          <address className="mt-4 font-mono text-[0.8125rem] leading-[1.7] text-cream/75 not-italic">
            {address.unit}
            <br />
            {address.venue}, {address.street}
            <br />
            {address.city}, {address.country}
          </address>
          <p className="mt-3 font-mono text-[0.8125rem] text-cream/75 tabular">{hours.display}</p>
        </div>

        <div className="lg:col-span-2">
          <FooterHeading>Follow and order</FooterHeading>
          <ul className="mt-4 space-y-2.5 font-mono text-[0.8125rem]">
            {[
              ['Instagram', links.instagram],
              ['Foodpanda', links.foodpanda],
              ['Google Maps', links.googleMaps],
            ].map(([label, href]) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  {label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Oversized wordmark, echoing the hero headline */}
      <p
        aria-hidden="true"
        className="display shell text-[min(16.2vw,14.6rem)] leading-[0.8] whitespace-nowrap text-cream select-none 2xl:px-18"
      >
        Brew District
      </p>

      <div className="shell mt-10 border-t border-cream/10 py-8 font-mono text-[0.6875rem] leading-[1.7] text-cream/55">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <p>Independent concept, not affiliated with Brew District. Photos from Pexels.</p>
          <div className="flex shrink-0 items-start gap-8">
            <a href="#home" className="inline-flex items-center gap-1.5 text-cream/75 transition-colors hover:text-cream">
              Back to top <ArrowUp aria-hidden="true" className="size-3.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
