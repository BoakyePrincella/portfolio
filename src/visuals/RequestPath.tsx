import * as m from 'motion/react-m'
import { appear, drawLeft, drawRight } from './motion'

const lanes = ['React interface', 'Laravel API', 'MySQL']

const messages = [
  { label: 'Complete this sale', from: 0, to: 1 },
  { label: 'Check stock', from: 1, to: 2 },
  { label: 'Save sale, update stock', from: 1, to: 2 },
  { label: 'Sale confirmed', from: 1, to: 0 },
]

/** One sale crossing the layers of the application, drawn as a sequence diagram. */
export function RequestPath() {
  return (
    <div>
      <ol className="grid grid-cols-3 gap-2 text-center text-sm font-semibold">
        {lanes.map((lane) => (
          <li
            key={lane}
            className="border-line bg-bg flex items-center justify-center rounded-md border px-1 py-2 leading-tight"
          >
            {lane}
          </li>
        ))}
      </ol>
      <div className="relative grid gap-5 pt-6 pb-4">
        {[1, 3, 5].map((sixth) => (
          <span
            key={sixth}
            aria-hidden
            className="border-line absolute inset-y-0 border-l border-dashed"
            style={{ left: `${(sixth / 6) * 100}%` }}
          />
        ))}
        {messages.map((message, index) => (
          <Message key={message.label} {...message} delay={0.3 + index * 0.5} />
        ))}
      </div>
    </div>
  )
}

interface MessageProps {
  label: string
  from: number
  to: number
  delay: number
}

function Message({ label, from, to, delay }: MessageProps) {
  const start = Math.min(from, to)
  const back = to < from
  return (
    <div
      className="relative"
      style={{ marginLeft: `${((start * 2 + 1) / 6) * 100}%`, width: '33.333%' }}
    >
      <m.p
        variants={appear}
        custom={delay}
        className="flex min-h-9 items-end justify-center px-2 pb-1.5 text-center text-sm leading-tight"
      >
        <span className="bg-surface px-1">{label}</span>
      </m.p>
      <m.div
        variants={back ? drawLeft : drawRight}
        custom={delay + 0.1}
        aria-hidden
        className={`border-accent relative border-t-2 ${back ? 'border-dashed' : ''}`}
      >
        <span
          className={`border-accent absolute -top-[5px] size-2 rotate-45 ${back ? 'left-0.5 border-b-2 border-l-2' : 'right-0.5 border-t-2 border-r-2'}`}
        />
      </m.div>
    </div>
  )
}
