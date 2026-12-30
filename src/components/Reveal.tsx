import * as m from 'motion/react-m'
import type { ReactNode } from 'react'

export const easeOut = [0.16, 1, 0.3, 1] as const

/**
 * The huge top margin counts everything above the screen as seen, so fast scrolling can never
 * leave a gap behind.
 */
export const revealMargin = '100000px 0px -8% 0px'

interface Props {
  className?: string
  /** Seconds to wait, for items that arrive one after another. */
  delay?: number
  children: ReactNode
}

/** Content fades in once, as it scrolls into view. */
export function Reveal({ className, delay = 0, children }: Props) {
  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: revealMargin }}
      transition={{ duration: 0.6, delay, ease: easeOut }}
    >
      {children}
    </m.div>
  )
}
