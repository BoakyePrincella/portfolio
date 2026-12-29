import type { ReactNode } from 'react'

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
      className={`py-20 md:py-28 ${className}`}
    >
      <div className="shell">
        <SectionHeading id={`${id}-title`} title={title} intro={intro} />
        {children}
      </div>
    </section>
  )
}

function SectionHeading({ id, title, intro }: { id: string; title: string; intro?: string }) {
  return (
    <div className="mb-10 max-w-2xl md:mb-14">
      <h2 id={id} className="text-title">
        {title}
      </h2>
      {intro && <p className="text-muted text-lead mt-4">{intro}</p>}
    </div>
  )
}
