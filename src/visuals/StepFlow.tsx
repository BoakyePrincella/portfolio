import * as m from 'motion/react-m'
import { appear, drawPath, pop } from './motion'

export interface Step {
  title: string
  detail: string
  /** An extra condition on this step, drawn with the "restricted" hatch. */
  gate?: string
}

/** A left-to-right process. Stacks into a vertical path on small screens. */
export function StepFlow({ steps }: { steps: Step[] }) {
  return (
    <ol
      className="grid gap-y-0 md:grid-cols-[repeat(var(--steps),minmax(0,1fr))]"
      style={{ '--steps': steps.length }}
    >
      {steps.map((step, index) => (
        <li
          key={step.title}
          className="relative flex gap-4 pb-7 last:pb-0 md:block md:pr-6 md:pb-0"
        >
          {index < steps.length - 1 && (
            <m.span
              variants={drawPath}
              custom={index * 0.35 + 0.2}
              aria-hidden
              className="bg-accent absolute top-4 left-[7px] h-full w-0.5 md:top-[7px] md:left-0 md:h-0.5 md:w-full"
            />
          )}
          <m.span
            variants={pop}
            custom={index * 0.35}
            aria-hidden
            className="border-accent bg-surface relative mt-1 size-4 shrink-0 rounded-full border-[3px] md:mt-0 md:block"
          />
          <m.div variants={appear} custom={index * 0.35 + 0.1} className="md:mt-4">
            <p className="leading-snug font-semibold">{step.title}</p>
            <p className="text-muted mt-1 text-sm leading-snug">{step.detail}</p>
            {step.gate && (
              <p className="hatch border-line mt-3 inline-block rounded-sm border p-1.5 text-sm leading-snug">
                <span className="bg-surface box-decoration-clone px-1">{step.gate}</span>
              </p>
            )}
          </m.div>
        </li>
      ))}
    </ol>
  )
}
