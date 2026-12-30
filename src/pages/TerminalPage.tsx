import { Link } from 'react-router'
import { profile } from '../data/profile'
import { usePageMeta } from '../hooks/usePageMeta'
import { Terminal } from '../terminal/Terminal'

/** The terminal on its own, for sharing as a direct link. */
export function TerminalPage() {
  usePageMeta(
    `Terminal | ${profile.name}`,
    `Explore the work of ${profile.name}, ${profile.title}, from an interactive terminal.`,
  )
  return (
    <div className="ink-section">
      <main className="mx-auto flex h-dvh min-h-[30rem] max-w-5xl flex-col gap-4 p-4 sm:gap-5 sm:p-8">
        <header className="flex flex-wrap items-end justify-between gap-x-8 gap-y-1">
          <div>
            <h1 className="text-heading">{profile.name}</h1>
            <p className="text-muted">
              {profile.title}, {profile.location}
            </p>
          </div>
          <Link to="/" className="link py-1">
            View the full portfolio
          </Link>
        </header>
        <Terminal fill />
      </main>
    </div>
  )
}
