import { Link } from 'react-router'
import type { Block } from './commands'

interface Props {
  blocks: Block[]
  onRun: (command: string) => void
}

export function TerminalOutput({ blocks, onRun }: Props) {
  return (
    <div className="grid max-w-[76ch] gap-2 leading-relaxed">
      {blocks.map((block, index) => (
        // Output never changes after it is printed, so the index is a stable key.
        <OutputBlock key={index} block={block} onRun={onRun} />
      ))}
    </div>
  )
}

function OutputBlock({ block, onRun }: { block: Block; onRun: Props['onRun'] }) {
  switch (block.kind) {
    case 'text':
      return <p>{block.text}</p>
    case 'heading':
      return <p className="mt-2 font-semibold text-white first:mt-0">{block.text}</p>
    case 'error':
      return <p className="text-[#ff9d8a]">{block.text}</p>
    case 'bullets':
      return (
        <ul className="marker:text-muted grid list-['-__'] gap-1 pl-5">
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )
    case 'rows':
      return (
        <dl className="grid gap-x-6 gap-y-2 sm:grid-cols-[minmax(7rem,auto)_1fr] sm:gap-y-1">
          {block.rows.map(({ term, detail, run }) => (
            <div key={term + detail} className="sm:contents">
              <dt className="text-accent max-w-[22ch]">
                {run ? (
                  <button type="button" onClick={() => onRun(run)} className="hover:underline">
                    {term}
                  </button>
                ) : (
                  term
                )}
              </dt>
              <dd>{detail}</dd>
            </div>
          ))}
        </dl>
      )
    case 'link': {
      const className = 'link w-fit break-all'
      if (block.href.startsWith('/projects/')) {
        return (
          <Link to={block.href} className={className}>
            {block.label}
          </Link>
        )
      }
      const external = block.href.startsWith('http')
      return (
        <a
          href={block.href}
          className={className}
          {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
        >
          {block.label}
        </a>
      )
    }
  }
}
