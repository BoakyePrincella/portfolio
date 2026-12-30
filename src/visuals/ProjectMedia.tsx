import type { Project, Screenshot } from '../data/projects'
import { ProjectVisual } from './ProjectVisual'

/**
 * The leading image of a project: a real screenshot when there is one, otherwise its
 * illustration. The shared transition name lets it travel between the home page and case study.
 */
export function ProjectMedia({ project }: { project: Project }) {
  const [screenshot] = project.screenshots
  if (!screenshot && !project.visual) return null
  return (
    <div style={{ viewTransitionName: `media-${project.slug}` }}>
      {screenshot ? (
        <FramedScreenshot shot={screenshot} />
      ) : (
        project.visual && <ProjectVisual id={project.visual} />
      )}
    </div>
  )
}

export function FramedScreenshot({ shot }: { shot: Screenshot }) {
  return (
    <figure>
      <div className="visual-panel rounded-panel overflow-hidden px-5 pt-5 sm:px-10 sm:pt-10">
        <div className="border-line bg-bg overflow-hidden rounded-t-md border border-b-0">
          <div aria-hidden className="border-line flex gap-1.5 border-b px-3.5 py-2.5">
            {[0, 1, 2].map((dot) => (
              <span key={dot} className="bg-line size-2 rounded-full" />
            ))}
          </div>
          <img
            src={shot.src}
            alt={shot.alt}
            width={shot.width}
            height={shot.height}
            loading="lazy"
            className="h-auto w-full"
          />
        </div>
      </div>
      {shot.caption && (
        <figcaption className="text-muted mt-2.5 text-sm">{shot.caption}</figcaption>
      )}
    </figure>
  )
}
