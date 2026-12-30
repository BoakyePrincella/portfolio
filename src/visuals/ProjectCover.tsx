import type { Screenshot } from '../data/projects'

/**
 * The picture at the top of a project card, always at its full width so logos are never cut off.
 * Decorative: the case study describes it in full.
 */
export function ProjectCover({ shot }: { shot: Screenshot }) {
  return (
    <div
      aria-hidden
      className="visual-panel border-line overflow-hidden border-b px-4 pt-4 sm:px-6 sm:pt-6"
    >
      <img
        src={shot.src}
        alt=""
        width={shot.width}
        height={shot.height}
        loading="lazy"
        className="aspect-[2.35] w-full rounded-t-lg object-cover object-top shadow-[0_4px_20px_-6px_rgb(0_0_0/0.3)] transition-transform duration-300 group-hover:-translate-y-1"
      />
    </div>
  )
}
