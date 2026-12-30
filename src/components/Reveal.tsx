import * as m from 'motion/react-m'
import type { ReactNode } from 'react'

export const easeOut = [0.16, 1, 0.3, 1] as const

interface Props {
  className?: string
  /** Seconds to wait, for items that arrive one after another. */
  delay?: number
  children: ReactNode
}

/** Content rises into place once, as it scrolls into view. */
export function Reveal({ className, delay = 0, children }: Props) {
  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 0.8, delay, ease: easeOut }}
    >
      {children}
    </m.div>
  )
}
