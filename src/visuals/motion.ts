import { easeOut } from '../components/Reveal'

/**
 * Shared steps for the illustrations. ProjectVisual switches its children from "hidden" to
 * "shown" when it scrolls into view, and `custom` sets how many seconds each part waits.
 */
export const appear = {
  hidden: { opacity: 0, y: 12 },
  shown: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay, duration: 0.5, ease: easeOut },
  }),
}

export const pop = {
  hidden: { scale: 0 },
  shown: (delay: number) => ({ scale: 1, transition: { delay, duration: 0.4, ease: easeOut } }),
}

const draw = (from: string) => ({
  hidden: { clipPath: from },
  shown: (delay: number) => ({
    clipPath: 'inset(-8px -8px -8px -8px)',
    transition: { delay, duration: 0.55, ease: easeOut },
  }),
})

export const drawRight = draw('inset(-8px 100% -8px -8px)')
export const drawLeft = draw('inset(-8px -8px -8px 100%)')
/** For lines that run across on wide screens and down on small ones. */
export const drawPath = draw('inset(0% 100% 100% 0%)')
