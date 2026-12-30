import { Link } from 'react-router'
import { buttonClass } from '../components/Button'
import { Stage } from '../components/Stage'
import { usePageMeta } from '../hooks/usePageMeta'

export function NotFoundPage() {
  usePageMeta('Page not found | Princella Boakye')
  return (
    <Stage className="grid min-h-[70svh] items-center">
      <div className="shell hero-rise py-24">
        <h1 className="text-page max-w-3xl">This page doesn’t exist</h1>
        <p className="text-muted text-lead mt-5 mb-9 max-w-xl">
          The address may have changed or been typed incorrectly. Everything is reachable from the
          home page.
        </p>
        <Link to="/" className={buttonClass('primary')}>
          Go to the home page
        </Link>
      </div>
    </Stage>
  )
}
