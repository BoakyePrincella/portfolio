import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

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
      className={`py-14 md:py-20 ${className}`}
    >
      <div className="shell">
        <div className="mb-8 max-w-2xl md:mb-10">
          <Reveal>
            <h2 id={`${id}-title`} className="text-title">
              {title}
            </h2>
          </Reveal>
          {intro && (
            <Reveal>
              <p className="text-muted text-lead mt-2">{intro}</p>
            </Reveal>
          )}
        </div>
        {children}
      </div>
    </section>
  )
}
