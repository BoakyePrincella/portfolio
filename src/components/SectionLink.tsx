import type { MouseEvent, ReactNode } from 'react'
import { Link, useLocation } from 'react-router'
import type { Topic } from '../lib/contact'

interface Props {
  section: string
  /** Preselects what the contact form is about. */
  topic?: Topic
  className?: string
  current?: boolean
  onNavigate?: () => void
  children: ReactNode
}

/** Links to a home page section. Scrolls smoothly when already there, and works from any page. */
export function SectionLink({ section, topic, className, current, onNavigate, children }: Props) {
  const { pathname } = useLocation()
  const onHome = pathname === '/'

  const handleClick = (event: MouseEvent) => {
    onNavigate?.()
    const target = document.getElementById(section)
    const opensElsewhere = event.metaKey || event.ctrlKey || event.shiftKey
    if (!onHome || !target || opensElsewhere) return
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
    target.scrollIntoView({ behavior: calm ? 'auto' : 'smooth' })
    target.focus({ preventScroll: true })
  }

  return (
    <Link
      to={`/#${section}`}
      state={topic ? { topic } : undefined}
      preventScrollReset={onHome}
      onClick={handleClick}
      aria-current={current ? 'true' : undefined}
      className={className}
    >
      {children}
    </Link>
  )
}
