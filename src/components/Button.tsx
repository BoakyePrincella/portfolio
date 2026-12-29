import type { ReactNode } from 'react'

type Variant = 'primary' | 'secondary'

const base =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-5 py-2.5 font-semibold whitespace-nowrap transition-[background-color,border-color,transform] duration-150 active:translate-y-px'

const variants: Record<Variant, string> = {
  primary: 'bg-accent text-on-accent hover:bg-[color-mix(in_oklab,var(--accent)_86%,var(--ink))]',
  secondary:
    'border border-[color-mix(in_oklab,var(--ink)_35%,transparent)] hover:border-ink hover:bg-surface',
}

export const buttonClass = (variant: Variant) => `${base} ${variants[variant]}`

interface Props {
  variant: Variant
  onClick: () => void
  children: ReactNode
}

export function Button({ variant, onClick, children }: Props) {
  return (
    <button type="button" onClick={onClick} className={buttonClass(variant)}>
      {children}
    </button>
  )
}
