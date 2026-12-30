import * as m from 'motion/react-m'
import type { ReactNode } from 'react'
import { easeOut, Reveal } from './Reveal'

interface Props {
  id: string
  title: string
  intro?: string
  className?: string
  children: ReactNode
}

/** A home page section with a linked heading. Focusable so in-page links move focus too. */
export function Section({ id, title, intro, className = '', children }: Props) {
  return (
    <section
      id={id}
      tabIndex={-1}
      aria-labelledby={`${id}-title`}
      className={`py-24 md:py-36 ${className}`}
    >
      <div className="shell">
        <div className="mb-14 grid items-end gap-x-14 gap-y-5 md:mb-20 lg:grid-cols-[1.4fr_1fr]">
          <m.h2
            id={`${id}-title`}
            className="text-title"
            initial={{ clipPath: 'inset(-10% 0% 100% 0%)', y: 40 }}
            whileInView={{ clipPath: 'inset(-10% 0% -20% 0%)', y: 0 }}
            viewport={{ once: true, margin: '0px 0px -10% 0px' }}
            transition={{ duration: 0.9, ease: easeOut }}
          >
            {title}
          </m.h2>
          {intro && (
            <Reveal delay={0.12}>
              <p className="text-muted text-lead max-w-xl">{intro}</p>
            </Reveal>
          )}
        </div>
        {children}
      </div>
    </section>
  )
}
