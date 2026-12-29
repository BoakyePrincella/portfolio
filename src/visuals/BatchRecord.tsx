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
                className={`h-6 rounded-sm sm:h-7 ${lineIndex <= index ? 'bg-accent' : 'hatch border-line border'}`}
              />
            ))}
          </div>
          <p className="mt-3 text-sm leading-tight font-semibold">{stage}</p>
        </li>
      ))}
    </ol>
  )
}
