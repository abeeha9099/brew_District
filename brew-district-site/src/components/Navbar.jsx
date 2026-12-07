import { useCallback, useState } from 'react'
import { AnimatePresence, m } from 'framer-motion'
import { ChevronsRight, Menu as MenuIcon, X } from 'lucide-react'
import { business, fullAddress, navItems } from '../data/business'
import { useActiveSection, useScrolled } from '../hooks/useScrollState'
import { useOpenStatus } from '../hooks/useOpenStatus'
import { useDialog } from '../hooks/useDialog'
import Button from './ui/Button'
import { InstagramIcon, Wordmark } from './ui/Bits'

const SECTION_IDS = navItems.map((n) => n.id)
const EASE = [0.16, 1, 0.3, 1]

export default function Navbar({ onOpenMenu }) {
  const scrolled = useScrolled(24)
  const active = useActiveSection(SECTION_IDS)
  const status = useOpenStatus()
  const [mobileOpen, setMobileOpen] = useState(false)
  const closeMobile = useCallback(() => setMobileOpen(false), [])
  const panelRef = useDialog(mobileOpen, closeMobile)

  return (
    <>
      {/* The bar sits on the cream hero like the reference, and keeps a hairline once scrolled */}
      <header
        className={`fixed inset-x-0 top-0 z-40 bg-cream transition-shadow duration-300 ${
          scrolled ? 'shadow-[0_1px_0_rgba(36,24,18,0.12)]' : ''
        }`}
      >
        <div className="shell flex h-16 items-center justify-between gap-6 lg:h-[5.375rem]">
          <Wordmark />

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-[clamp(1.75rem,2.9vw,2.75rem)]">
              {navItems.map((item) => {
                const isActive = active === item.id
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      aria-current={isActive ? 'true' : undefined}
                      className={`relative py-2 text-[0.8125rem] font-semibold tracking-[0.04em] uppercase transition-colors duration-300 ${
                        isActive ? 'text-espresso' : 'text-espresso/70 hover:text-espresso'
                      }`}
                    >
                      {item.label}
                      <span
                        aria-hidden="true"
                        className={`absolute -bottom-0.5 left-0 h-[2px] bg-caramel-deep transition-all duration-500 ease-[var(--ease-editorial)] ${
                          isActive ? 'w-full' : 'w-0'
                        }`}
                      />
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <span className="hidden sm:block">
              <Button size="sm" onClick={() => onOpenMenu()}>
                View Menu
              </Button>
            </span>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              className="inline-flex size-10 items-center justify-center rounded-[3px] border border-espresso/25 text-espresso lg:hidden"
            >
              <MenuIcon aria-hidden="true" className="size-5" strokeWidth={1.75} />
              <span className="sr-only">Open navigation</span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <m.div
            id="mobile-menu"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-espresso text-cream lg:hidden"
            initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <div className="shell flex h-16 items-center justify-between">
              <Wordmark tone="light" />
              <button
                type="button"
                onClick={closeMobile}
                className="inline-flex size-10 items-center justify-center rounded-[3px] border border-cream/30"
              >
                <X aria-hidden="true" className="size-5" strokeWidth={1.75} />
                <span className="sr-only">Close navigation</span>
              </button>
            </div>

            <nav aria-label="Mobile" className="shell flex-1 pt-6">
              <ul className="border-t border-cream/15">
                {navItems.map((item, i) => (
                  <m.li
                    key={item.id}
                    className="border-b border-cream/15"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 + i * 0.05, ease: EASE }}
                  >
                    <a
                      href={`#${item.id}`}
                      onClick={closeMobile}
                      className="display flex items-baseline justify-between py-4 text-[2.75rem] leading-none"
                    >
                      {item.label}
                      <span className="font-mono text-xs text-caramel tabular">0{i + 1}</span>
                    </a>
                  </m.li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => {
                  closeMobile()
                  onOpenMenu()
                }}
                className="mt-8 flex w-full items-center justify-between rounded-[3px] bg-cream px-5 py-4 text-xs font-extrabold tracking-[0.08em] text-espresso uppercase"
              >
                View the full menu
                <ChevronsRight aria-hidden="true" className="size-4" />
              </button>
            </nav>

            <div className="shell mt-10 grid gap-3 border-t border-cream/15 py-8 font-mono text-[0.8125rem] text-cream/75">
              <p>{fullAddress}</p>
              <p>
                {status.label} · {business.hours.display}
              </p>
              <a href={business.links.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-cream">
                <InstagramIcon /> {business.links.instagramHandle}
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  )
}
