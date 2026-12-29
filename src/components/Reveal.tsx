import * as m from 'motion/react-m'
import type { ReactNode } from 'react'

interface Props {
  className?: string
  children: ReactNode
}

/** A small rise as content scrolls into view, once. Content is never fully hidden. */
export function Reveal({ className, children }: Props) {
  return (
    <m.div
      className={className}
      initial={{ opacity: 0.25, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.45, ease: [0.2, 0.7, 0.2, 1] }}
    >
      {children}
    </m.div>
  )
}
