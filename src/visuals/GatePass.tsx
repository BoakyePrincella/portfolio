import * as m from 'motion/react-m'
import { appear, drawPath } from './motion'

const scan = {
  hidden: { top: '0%', opacity: 0 },
  shown: { top: ['0%', '100%', '0%'], opacity: [1, 1, 0], transition: { duration: 1.6 } },
}

const fields = ['Visitor', 'Vehicle', 'Driver', 'Waybill']

/** Deliberately not a real QR code: a fixed pattern that only suggests one. */
const pattern = [
  '111010111',
  '101001101',
  '111011111',
  '000110010',
  '101011101',
  '010100110',
  '111010011',
  '101101010',
  '111011101',
]

/** A gate pass being scanned into four linked records. */
export function GatePass() {
  return (
    <div className="grid grid-cols-[auto_1fr] items-center gap-6 sm:gap-8">
      <div className="relative p-3">
        {[
          'top-0 left-0 border-t-2 border-l-2',
          'top-0 right-0 border-t-2 border-r-2',
          'bottom-0 left-0 border-b-2 border-l-2',
          'right-0 bottom-0 border-r-2 border-b-2',
        ].map((corner) => (
          <span key={corner} aria-hidden className={`border-accent absolute size-5 ${corner}`} />
        ))}
        <svg
          viewBox="0 0 9 9"
          className="text-ink size-24 sm:size-28"
          aria-hidden
          shapeRendering="crispEdges"
        >
          {pattern.flatMap((row, y) =>
            [...row].map((cell, x) =>
              cell === '1' ? (
                <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill="currentColor" />
              ) : null,
            ),
          )}
        </svg>
        <m.span variants={scan} aria-hidden className="bg-accent absolute inset-x-0 h-0.5" />
      </div>
      <ul className="relative grid gap-3">
        <m.span
          variants={drawPath}
          custom={0.7}
          aria-hidden
          className="bg-accent absolute inset-y-4 left-0 w-0.5"
        />
        {fields.map((field, index) => (
          <m.li variants={appear} custom={0.8 + index * 0.18} key={field} className="relative pl-5">
            <span aria-hidden className="bg-accent absolute top-1/2 left-0 h-0.5 w-3.5" />
            <span className="border-line bg-bg block rounded-md border px-3 py-1.5 text-sm font-semibold">
              {field}
            </span>
          </m.li>
        ))}
      </ul>
    </div>
  )
}
