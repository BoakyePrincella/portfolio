import type { ReactNode } from 'react'

type Variant = 'primary' | 'secondary'

const base =
  'inline-flex min-h-11 text-[0.9375rem] items-center justify-center gap-2 rounded-lg px-5 py-2.5 font-semibold whitespace-nowrap transition-[background-color,border-color,opacity,transform] duration-150 active:translate-y-px'

const variants: Record<Variant, string> = {
  primary: 'bg-button text-white hover:opacity-88',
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
