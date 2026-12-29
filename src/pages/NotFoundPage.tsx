import { Link } from 'react-router'
import { buttonClass } from '../components/Button'
import { usePageMeta } from '../hooks/usePageMeta'

export function NotFoundPage() {
  usePageMeta('Page not found | Princella Boakye')
  return (
    <div className="shell py-28 md:py-40">
      <h1 className="text-title">This page doesn’t exist</h1>
      <p className="text-muted text-lead mt-4 mb-8 max-w-xl">
        The address may have changed or been typed incorrectly. Everything is reachable from the
        home page.
      </p>
      <Link to="/" className={buttonClass('primary')}>
        Go to the home page
      </Link>
    </div>
  )
}
