import { useScroll } from 'motion/react'
import * as m from 'motion/react-m'

/** Reading progress, drawn along the bottom edge of the header. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  return (
    <m.span
      aria-hidden
      className="bg-accent absolute inset-x-0 -bottom-px h-0.5 origin-left"
      style={{ scaleX: scrollYProgress }}
    />
  )
}
