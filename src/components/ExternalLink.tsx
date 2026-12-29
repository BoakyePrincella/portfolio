import { ArrowUpRight } from 'lucide-react'
import type { ReactNode } from 'react'

interface Props {
  href: string
  className?: string
  children: ReactNode
}

export function ExternalLink({ href, className = 'link', children }: Props) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={`inline-flex items-center gap-1 ${className}`}
    >
      {children}
      <ArrowUpRight size={15} aria-hidden className="shrink-0" />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  )
}
