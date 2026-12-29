import { useEffect } from 'react'
import { useLocation } from 'react-router'

export function usePageMeta(title: string, description?: string) {
  const { pathname } = useLocation()

  useEffect(() => {
    document.title = title
    if (description) {
      document.querySelector('meta[name="description"]')?.setAttribute('content', description)
    }
    // No canonical tag until the real domain is known. See SITE_URL in the README.
    if (!__SITE_URL__) return
    let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!link) {
      link = document.createElement('link')
      link.rel = 'canonical'
      document.head.append(link)
    }
    link.href = `${__SITE_URL__}${pathname}`
  }, [title, description, pathname])
}
