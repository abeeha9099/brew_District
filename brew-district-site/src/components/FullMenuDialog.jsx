import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, m } from 'framer-motion'
import { ArrowUpRight, X } from 'lucide-react'
import { formatPrice, menu, menuItemCount } from '../data/menu'
import { business } from '../data/business'
import { useDialog } from '../hooks/useDialog'

const EASE = [0.16, 1, 0.3, 1]

function CategoryNav({ active, onSelect, className = '' }) {
  return (
    <nav aria-label="Menu categories" className={className}>
      <ul className="flex gap-2 lg:flex-col lg:gap-0">
        {menu.map((cat) => {
          const isActive = active === cat.id
          return (
            <li key={cat.id} className="shrink-0">
              <button
                type="button"
                onClick={() => onSelect(cat.id)}
                aria-current={isActive ? 'true' : undefined}
                className={`whitespace-nowrap transition-colors duration-300 lg:flex lg:w-full lg:items-baseline lg:justify-between lg:border-b lg:border-espresso/10 lg:py-3 lg:text-left ${
                  isActive
                    ? 'bg-espresso text-cream lg:bg-transparent lg:text-espresso'
                    : 'border border-espresso/15 text-espresso/65 hover:text-espresso lg:border-x-0 lg:border-t-0'
                } rounded-[3px] px-3.5 py-2 font-sans text-xs font-bold tracking-[0.06em] uppercase lg:rounded-none lg:px-0 lg:font-condensed lg:text-lg lg:font-normal lg:tracking-normal lg:normal-case`}
              >
                <span className={isActive ? 'lg:font-semibold lg:text-caramel-deep' : ''}>{cat.name.replace(/^The /, '')}</span>
                <span className="hidden font-mono text-[0.7rem] text-espresso/50 tabular lg:inline">{cat.items.length}</span>
              </button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

export default function FullMenuDialog({ open, category, onClose }) {
  const panelRef = useDialog(open, onClose)
  const scrollRef = useRef(null)
  const [active, setActive] = useState(menu[0].id)

  // Opened from a product card: jump straight to its category.
  useEffect(() => {
    if (!open || !category) return undefined
    const id = requestAnimationFrame(() => {
      const root = scrollRef.current
      const target = root?.querySelector(`[data-category="${category}"]`)
      if (root && target) {
        root.scrollTop = target.offsetTop - 8
        setActive(category)
      }
    })
    return () => cancelAnimationFrame(id)
  }, [open, category])

  // Highlight the category currently at the top of the list.
  useEffect(() => {
    if (!open) return undefined
    const root = scrollRef.current
    if (!root) return undefined
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting)
        if (visible[0]) setActive(visible[0].target.dataset.category)
      },
      { root, rootMargin: '0px 0px -75% 0px' },
    )
    root.querySelectorAll('[data-category]').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [open])

  const select = (id) => {
    const target = scrollRef.current?.querySelector(`[data-category="${id}"]`)
    if (!target || !scrollRef.current) return
    setActive(id)
    scrollRef.current.scrollTo({ top: target.offsetTop - 8, behavior: 'smooth' })
  }

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[60]">
          <m.div
            aria-hidden="true"
            className="absolute inset-0 bg-espresso/70 backdrop-blur-[2px]"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          />
          <m.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="full-menu-title"
            className="absolute inset-0 flex flex-col bg-cream text-espresso lg:left-auto lg:w-[min(68rem,94vw)]"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <header className="flex items-start justify-between gap-6 border-b border-espresso/10 px-5 pt-6 pb-5 sm:px-8 lg:px-12 lg:pt-10">
              <div>
                <p className="label text-caramel-deep">
                  {menuItemCount} items · Prices in PKR
                </p>
                <h2 id="full-menu-title" className="display mt-3 text-[clamp(2.6rem,5vw,4rem)] leading-none">
                  The Full Menu
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex size-11 shrink-0 items-center justify-center rounded-[3px] border border-espresso/25 transition-colors hover:bg-espresso hover:text-cream"
              >
                <X aria-hidden="true" className="size-5" strokeWidth={1.5} />
                <span className="sr-only">Close menu</span>
              </button>
            </header>

            <CategoryNav
              active={active}
              onSelect={select}
              className="no-scrollbar overflow-x-auto border-b border-espresso/10 px-5 py-3 sm:px-8 lg:hidden"
            />

            <div className="flex min-h-0 flex-1">
              <CategoryNav
                active={active}
                onSelect={select}
                className="hidden w-64 shrink-0 overflow-y-auto border-r border-espresso/10 px-12 py-8 lg:block"
              />

              <div ref={scrollRef} className="relative min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pt-8 pb-16 sm:px-8 lg:px-14">
                <div className="space-y-14">
                  {menu.map((cat) => (
                    <section key={cat.id} data-category={cat.id} aria-labelledby={`fm-${cat.id}`}>
                      <div className="flex items-baseline justify-between gap-4 border-b border-espresso pb-3">
                        <h3 id={`fm-${cat.id}`} className="display text-[2rem] leading-none">
                          {cat.name}
                        </h3>
                        <p className="label text-right text-espresso/65">{cat.blurb}</p>
                      </div>
                      <ul className="mt-2">
                        {cat.items.map((item) => (
                          <li key={item.name} className="border-b border-espresso/10 py-4">
                            <div className="flex items-baseline">
                              <span className="font-condensed text-lg leading-snug font-medium sm:text-xl">{item.name}</span>
                              <span aria-hidden="true" className="leader" />
                              <span className="font-mono text-sm font-bold tabular">{formatPrice(item.price)}</span>
                            </div>
                            {item.note && <p className="mt-1 font-mono text-[0.75rem] text-espresso/70">{item.note}</p>}
                          </li>
                        ))}
                      </ul>
                    </section>
                  ))}
                </div>

                <div className="mt-14 grid gap-6 border-t border-espresso/15 pt-8 sm:justify-items-end">
                  <a
                    href={business.links.foodpanda}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center justify-center gap-2 rounded-[3px] bg-espresso px-5 py-3 text-xs font-extrabold tracking-[0.08em] text-cream uppercase transition-colors hover:bg-caramel-deep"
                  >
                    Order on Foodpanda
                    <ArrowUpRight aria-hidden="true" className="size-3.5" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </div>
              </div>
            </div>
          </m.div>
        </div>
      )}
    </AnimatePresence>
  )
}
