import { Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router'
import { profile } from '../data/profile'
import { useActiveSection } from '../hooks/useActiveSection'
import { buttonClass } from './Button'
import { CvLink } from './CvLink'
import { ScrollProgress } from './ScrollProgress'
import { SectionLink } from './SectionLink'
import { ThemeToggle } from './ThemeToggle'

const links = [
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'about', label: 'About' },
  { id: 'terminal', label: 'Terminal' },
  { id: 'contact', label: 'Contact' },
] as const

const sectionIds = ['home', ...links.map((link) => link.id)]

export function Navigation() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const observed = useActiveSection(sectionIds, pathname === '/')
  const active = pathname.startsWith('/projects/') ? 'projects' : observed
  const close = () => setOpen(false)

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      menuButton.current?.focus()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    <header className="site-header border-line sticky top-0 z-40 border-b transition-colors duration-300 bg-bg text-ink">
      <nav aria-label="Main" className="shell flex h-16 items-center justify-between gap-4">
        <SectionLink
          section="home"
          onNavigate={close}
          current={active === 'home'}
          className="py-2 text-lg font-semibold tracking-tight [font-stretch:86%]"
        >
          {profile.name}
        </SectionLink>

        <ul className="ml-auto hidden items-center lg:flex">
          {links.map((link) => (
            <li key={link.id}>
              <SectionLink
                section={link.id}
                current={active === link.id}
                className="text-muted hover:text-ink aria-[current]:text-ink after:bg-accent relative block px-3 py-2 text-[0.9375rem] font-medium transition-colors after:absolute after:inset-x-3 after:bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:transition-transform after:duration-300 aria-[current]:after:scale-x-100"
              >
                {link.label}
              </SectionLink>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1">
          <ThemeToggle />
          <div className="ml-2 hidden sm:block">
            <CvLink className={buttonClass('secondary')} />
          </div>
          <button
            ref={menuButton}
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="hover:bg-wash -mr-2 grid size-11 place-items-center rounded-md lg:hidden"
          >
            {open ? <X size={22} aria-hidden /> : <Menu size={22} aria-hidden />}
          </button>
        </div>
      </nav>
      <ScrollProgress />

      <div
        id="mobile-menu"
        hidden={!open}
        className="border-line bg-bg absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-y lg:hidden"
      >
        <ul className="shell divide-line divide-y py-2">
          {links.map((link) => (
            <li key={link.id}>
              <SectionLink
                section={link.id}
                onNavigate={close}
                current={active === link.id}
                className="aria-[current]:text-accent block py-3.5 text-lg font-medium"
              >
                {link.label}
              </SectionLink>
            </li>
          ))}
          <li className="py-4 sm:hidden">
            <CvLink className={`${buttonClass('secondary')} w-full`} onNavigate={close} />
          </li>
        </ul>
      </div>
    </header>
  )
}
