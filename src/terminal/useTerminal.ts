import { useRef, useState } from 'react'
import { completeInput, runCommand, type Block, type Effect } from './commands'

export interface Entry {
  id: number
  command: string
  blocks: Block[]
}

function performEffect(effect: Exclude<Effect, { type: 'clear' }>) {
  const link = document.createElement('a')
  link.href = effect.href
  if (effect.type === 'download') {
    link.download = effect.fileName
  } else {
    link.target = '_blank'
    link.rel = 'noreferrer'
  }
  link.click()
}

export function useTerminal() {
  const [entries, setEntries] = useState<Entry[]>([])
  const [input, setInput] = useState('')
  const history = useRef<string[]>([])
  /** Position in history. Equal to its length when the visitor is on a new line. */
  const cursor = useRef(0)
  const nextId = useRef(0)

  const execute = (raw: string) => {
    const command = raw.trim()
    setInput('')
    if (!command) return

    history.current.push(command)
    cursor.current = history.current.length

    const { blocks, effect } = runCommand(command)
    if (effect?.type === 'clear') {
      setEntries([])
      return
    }
    const id = nextId.current++
    setEntries((current) => [...current, { id, command, blocks }])
    if (effect) performEffect(effect)
  }

  const recall = (direction: 'older' | 'newer') => {
    const step = direction === 'older' ? -1 : 1
    cursor.current = Math.min(Math.max(cursor.current + step, 0), history.current.length)
    setInput(history.current[cursor.current] ?? '')
  }

  return { entries, input, setInput, completion: completeInput(input), execute, recall }
}
