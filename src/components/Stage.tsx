import { useLayoutEffect, useRef, type ReactNode } from 'react'

/** The blue opening of a page. While it sits under the header, the header takes its colour. */
export function Stage({ className = '', children }: { className?: string; children: ReactNode }) {
  const element = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const root = document.documentElement
    const update = () => {
      const bottom = element.current?.getBoundingClientRect().bottom ?? 0
      root.toggleAttribute('data-on-stage', bottom > 64)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      root.removeAttribute('data-on-stage')
    }
  }, [])

  return (
    <div ref={element} className={`stage ${className}`}>
      {children}
    </div>
  )
}
