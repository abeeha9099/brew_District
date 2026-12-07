import { marqueeItems } from '../data/menu'

/** Dark band of thin condensed caps, scrolling slowly, like the reference. */
export default function Marquee() {
  return (
    <div className="overflow-hidden bg-espresso text-cream">
      <div className="flex h-[clamp(5rem,12.3vw,11rem)] items-center">
        <div className="flex w-max animate-marquee motion-reduce:animate-none">
          {[0, 1].map((copy) => (
            <ul
              key={copy}
              aria-hidden={copy === 1 ? 'true' : undefined}
              aria-label={copy === 0 ? 'Menu highlights' : undefined}
              className="flex shrink-0 items-center"
            >
              {marqueeItems.map((item) => (
                <li
                  key={item}
                  className="flex items-center font-condensed text-[clamp(2.4rem,6.4vw,5.75rem)] leading-none font-extralight tracking-[-0.01em] whitespace-nowrap uppercase"
                >
                  <span className="px-[clamp(0.75rem,1.6vw,1.5rem)]">{item}</span>
                  <span aria-hidden="true" className="text-[0.5em] text-caramel">
                    •
                  </span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  )
}
