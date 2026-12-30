import {
  siCss,
  siHtml5,
  siLinux,
  siPostman,
  siUbuntu,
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
  CSS: siCss,
  HTML: siHtml5,
  Linux: siLinux,
  Postman: siPostman,
  Ubuntu: siUbuntu,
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
const useTextColour = new Set(['GitHub', 'Linux', 'TanStack'])

/** Services such as "Supabase Storage" share the logo of the product they belong to. */
const findIcon = (name: string) =>
  icons[name] ?? (name.startsWith('Supabase ') ? siSupabase : undefined)

/** Renders nothing for skills that have no logo, such as "REST API development". */
export function TechIcon({ name }: { name: string }) {
  const icon = findIcon(name)
  if (!icon) return null
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      className="size-5 shrink-0"
      fill={useTextColour.has(name) ? 'currentColor' : `#${icon.hex}`}
    >
      <path d={icon.path} />
    </svg>
  )
}

interface Props {
  names: string[]
  /** Draws each name in a small rounded box. */
  chips?: boolean
  small?: boolean
  className?: string
}

export function TechStack({ names, chips = false, small = false, className = '' }: Props) {
  if (names.length === 0) return null
  return (
    <ul
      aria-label="Built with"
      className={`flex flex-wrap ${chips ? 'gap-2' : 'gap-x-5 gap-y-2.5'} ${className}`}
    >
      {names.map((name) => {
        return (
          <li
            key={name}
            className={`inline-flex items-center font-medium ${chips ? 'bg-chip rounded-lg' : ''} ${small ? 'gap-1.5 px-2.5 py-1 text-[0.8125rem] [&_svg]:size-4' : chips ? 'gap-2 px-3 py-2 text-[0.9375rem]' : 'gap-2'}`}
          >
            <TechIcon name={name} />
            {name}
          </li>
        )
      })}
    </ul>
  )
}
