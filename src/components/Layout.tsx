import { LazyMotion, MotionConfig } from 'motion/react'
import { Outlet, ScrollRestoration } from 'react-router'
import { Footer } from './Footer'
import { Navigation } from './Navigation'

// Loaded separately so animation code never delays the first render.
const loadFeatures = () => import('../motionFeatures').then((module) => module.default)

export function Layout() {
  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion="user">
        <a
          href="#main"
          className="bg-accent text-on-accent fixed top-3 left-3 z-50 -translate-y-20 rounded px-4 py-2 font-medium focus:translate-y-0"
        >
          Skip to content
        </a>
        <Navigation />
        <main id="main" tabIndex={-1}>
          <Outlet />
        </main>
        <Footer />
        <ScrollRestoration />
      </MotionConfig>
    </LazyMotion>
  )
}
