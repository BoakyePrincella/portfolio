import * as m from 'motion/react-m'
import { drawRight } from './motion'

const stages = ['Production', 'Quality control', 'Batch record']

/** One batch record filling in as the batch moves through the factory. */
export function BatchRecord() {
  return (
    <ol className="grid grid-cols-3 gap-3 sm:gap-5">
      {stages.map((stage, index) => (
        <li key={stage} className="flex flex-col">
          <div aria-hidden className="border-line bg-bg grid gap-2.5 rounded-md border p-3 sm:p-4">
            {stages.map((line, lineIndex) => (
              <span
                key={line}
                className="hatch border-line relative h-6 overflow-hidden rounded-sm border sm:h-8"
              >
                {lineIndex <= index && (
                  <m.span
                    variants={drawRight}
                    custom={index * 0.55 + lineIndex * 0.16}
                    className="bg-accent absolute -inset-px"
                  />
                )}
              </span>
            ))}
          </div>
          <p className="mt-3 text-sm leading-tight font-semibold">{stage}</p>
        </li>
      ))}
    </ol>
  )
}
