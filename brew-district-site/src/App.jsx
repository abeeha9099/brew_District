import { useCallback, useState } from 'react'
import { LazyMotion, MotionConfig, domAnimation } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import SignatureMenu from './components/SignatureMenu'
import Story from './components/Story'
import Marquee from './components/Marquee'
import MatchaFeature from './components/MatchaFeature'
import Experience from './components/Experience'
import VisitUs from './components/VisitUs'
import Footer from './components/Footer'
import FullMenuDialog from './components/FullMenuDialog'

export default function App() {
  // `category` lets a product card open the menu at its own section.
  const [menu, setMenu] = useState({ open: false, category: null })
  const openMenu = useCallback((category = null) => setMenu({ open: true, category }), [])
  const closeMenu = useCallback(() => setMenu((s) => ({ ...s, open: false })), [])

  return (
    // LazyMotion + `m` components ship only the animation features this page uses.
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <a
          href="#main"
          className="fixed top-3 left-3 z-[70] -translate-y-24 rounded-[3px] bg-caramel-deep px-4 py-3 text-xs font-extrabold tracking-[0.08em] text-cream uppercase focus:translate-y-0"
        >
          Skip to content
        </a>

        <div className="overflow-x-clip">
          <Navbar onOpenMenu={openMenu} />
          {/* Section order follows the reference: hero, product band, split, marquee, split, community, form */}
          <main id="main">
            <Hero />
            <SignatureMenu onOpenMenu={openMenu} />
            <Story onOpenMenu={openMenu} />
            <Marquee />
            <MatchaFeature onOpenMenu={openMenu} />
            <Experience />
            <VisitUs />
          </main>
          <Footer onOpenMenu={openMenu} />
        </div>

        <FullMenuDialog open={menu.open} category={menu.category} onClose={closeMenu} />
      </MotionConfig>
    </LazyMotion>
  )
}
