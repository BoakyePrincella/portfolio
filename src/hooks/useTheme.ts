import { useCallback, useEffect, useState } from 'react'

const isDark = () => document.documentElement.classList.contains('dark')

function savedTheme(): string | null {
  try {
    return localStorage.getItem('theme')
  } catch {
    return null
  }
}

/** The initial class is set by the inline script in index.html. */
export function useTheme() {
  const [dark, setDark] = useState(isDark)

  const apply = useCallback((next: boolean) => {
    document.documentElement.classList.toggle('dark', next)
    setDark(next)
  }, [])

  useEffect(() => {
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', dark ? '#101216' : '#f4f5f7')
  }, [dark])

  // Follow the system until the visitor makes a choice.
  useEffect(() => {
    const query = matchMedia('(prefers-color-scheme: dark)')
    const onChange = () => {
      if (!savedTheme()) apply(query.matches)
    }
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [apply])

  const toggle = () => {
    const next = !isDark()
    apply(next)
    try {
      localStorage.setItem('theme', next ? 'dark' : 'light')
    } catch {
      // Storage can be blocked. The theme still changes for this visit.
    }
  }

  return { dark, toggle }
}
