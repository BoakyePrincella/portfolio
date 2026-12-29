import { CornerDownLeft } from 'lucide-react'
import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { TerminalOutput } from './TerminalOutput'
import { useTerminal } from './useTerminal'

const quickCommands = ['help', 'about', 'projects', 'skills', 'experience', 'contact', 'clear']

/** `fill` stretches the terminal to the height of its flex parent. */
export function Terminal({ fill = false }: { fill?: boolean }) {
  const { entries, input, setInput, completion, execute, recall } = useTerminal()
  const [runCount, setRunCount] = useState(0)
  const screen = useRef<HTMLDivElement>(null)

  // Bring the newest command to the top of the output, so long answers read from the start.
  useEffect(() => {
    if (runCount === 0) return
    const element = screen.current
    const latest = element?.querySelector<HTMLElement>('[data-entry]:last-of-type')
    if (!element || !latest) return
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
    element.scrollTo({ top: latest.offsetTop - 16, behavior: calm ? 'auto' : 'smooth' })
  }, [runCount])

  const run = (command: string) => {
    execute(command)
    setRunCount((count) => count + 1)
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Tab' && !event.shiftKey && completion) {
      // Only captured when there is something to complete, so Tab never traps the keyboard.
      event.preventDefault()
      setInput(completion)
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
      event.preventDefault()
      recall(event.key === 'ArrowUp' ? 'older' : 'newer')
    } else if (event.key === 'Escape') {
      setInput('')
    }
  }

  return (
    <div className={fill ? 'flex min-h-0 flex-1 flex-col' : ''}>
      <div
        className={`rounded-panel overflow-hidden border border-[#2d323c] bg-[#0c0e12] font-mono text-sm text-[#d9dce3] [--accent:#9aa7ff] [--line:#2d323c] [--muted:#9aa1ae] ${fill ? 'flex min-h-0 flex-1 flex-col' : ''}`}
      >
        <div className="flex items-center gap-4 border-b border-[#2d323c] px-4 py-3">
          <span aria-hidden className="flex gap-2">
            {[0, 1, 2].map((dot) => (
              <span key={dot} className="size-2.5 rounded-full bg-[#3b414d]" />
            ))}
          </span>
          <span className="text-muted">princella@portfolio</span>
        </div>

        <div
          ref={screen}
          role="log"
          aria-label="Terminal output"
          tabIndex={0}
          className={`relative overflow-y-auto overscroll-contain px-4 py-4 sm:px-5 ${fill ? 'min-h-0 flex-1' : 'h-[min(22rem,55svh)]'}`}
        >
          {entries.length === 0 ? (
            <p className="text-muted max-w-prose">
              Nothing here yet. Type <b className="font-semibold text-[#d9dce3]">help</b> to see
              every command, or start with <b className="font-semibold text-[#d9dce3]">projects</b>.
            </p>
          ) : (
            entries.map((entry) => (
              <div key={entry.id} data-entry className="terminal-entry mb-6">
                <p className="mb-2 break-words">
                  <Prompt /> {entry.command}
                </p>
                <TerminalOutput blocks={entry.blocks} onRun={run} />
              </div>
            ))
          )}
        </div>

        <form
          onSubmit={(event) => {
            event.preventDefault()
            run(input)
          }}
          className="has-[input:focus-visible]:border-accent flex items-center gap-2 border-t border-[#2d323c] py-1.5 pr-1.5 pl-4 sm:pl-5"
        >
          <Prompt />
          <span className="relative min-w-0 flex-1">
            {completion && (
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 flex items-center text-base whitespace-pre text-[#6d7482] sm:text-sm"
              >
                <span className="invisible">{input}</span>
                {completion.slice(input.length)}
              </span>
            )}
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={handleKeyDown}
              aria-label="Terminal command"
              placeholder="Type a command"
              autoCapitalize="none"
              autoComplete="off"
              autoCorrect="off"
              spellCheck={false}
              enterKeyHint="go"
              className="relative h-11 w-full bg-transparent text-base outline-none placeholder:text-[#7c8391] sm:text-sm"
            />
          </span>
          <button
            type="submit"
            aria-label="Run command"
            className="grid size-11 shrink-0 place-items-center rounded-md transition-colors hover:bg-[#20242d]"
          >
            <CornerDownLeft size={17} aria-hidden />
          </button>
        </form>
      </div>

      <ul aria-label="Commands to run" className="mt-4 flex flex-wrap gap-2">
        {quickCommands.map((command) => (
          <li key={command}>
            <button
              type="button"
              onClick={() => run(command)}
              className="border-line bg-surface hover:border-ink min-h-11 rounded-md border px-4 font-mono text-sm transition-colors"
            >
              {command}
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Prompt() {
  return (
    <span aria-hidden className="text-accent">
      ~ $
    </span>
  )
}
