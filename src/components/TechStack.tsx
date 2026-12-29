import {
  siDocker,
  siFlask,
  siGit,
  siGithub,
  siGithubactions,
  siJavascript,
  siLaravel,
  siMysql,
  siPhp,
  siPostgresql,
  siPython,
  siReact,
  siSupabase,
  siTailwindcss,
  siTanstack,
  siTypescript,
  siVite,
  siVitest,
  siVuedotjs,
  type SimpleIcon,
} from 'simple-icons'

const icons: Record<string, SimpleIcon> = {
  Docker: siDocker,
  Flask: siFlask,
  Git: siGit,
  GitHub: siGithub,
  'GitHub Actions': siGithubactions,
  JavaScript: siJavascript,
  Laravel: siLaravel,
  MySQL: siMysql,
  PHP: siPhp,
  PostgreSQL: siPostgresql,
  Python: siPython,
  React: siReact,
  Supabase: siSupabase,
  'Tailwind CSS': siTailwindcss,
  TanStack: siTanstack,
  TypeScript: siTypescript,
  Vite: siVite,
  Vitest: siVitest,
  'Vue.js': siVuedotjs,
}

/** These brand colours vanish on a light or dark page, so they use the text colour instead. */
const useTextColour = new Set(['GitHub', 'TanStack'])

/** Services such as "Supabase Storage" share the logo of the product they belong to. */
const findIcon = (name: string) => icons[name] ?? icons[name.split(' ')[0] ?? '']

export function TechStack({ names, className = '' }: { names: string[]; className?: string }) {
  if (names.length === 0) return null
  return (
    <ul aria-label="Built with" className={`flex flex-wrap gap-x-5 gap-y-2.5 ${className}`}>
      {names.map((name) => {
        const icon = findIcon(name)
        return (
          <li key={name} className="inline-flex items-center gap-2 font-medium">
            {icon && (
              <svg
                viewBox="0 0 24 24"
                aria-hidden
                className="size-5 shrink-0"
                fill={useTextColour.has(name) ? 'currentColor' : `#${icon.hex}`}
              >
                <path d={icon.path} />
              </svg>
            )}
            {name}
          </li>
        )
      })}
    </ul>
  )
}
