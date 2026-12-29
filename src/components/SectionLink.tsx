import type { MouseEvent, ReactNode } from 'react'
import { Link, useLocation } from 'react-router'

interface Props {
  section: string
  className?: string
  current?: boolean
  onNavigate?: () => void
  children: ReactNode
}

/** Links to a home page section. Scrolls smoothly when already there, and works from any page. */
export function SectionLink({ section, className, current, onNavigate, children }: Props) {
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
      preventScrollReset={onHome}
      onClick={handleClick}
      aria-current={current ? 'true' : undefined}
      className={className}
    >
      {children}
    </Link>
  )
}
