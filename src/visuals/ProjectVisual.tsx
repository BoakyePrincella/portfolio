import type { ReactNode } from 'react'
import type { VisualId } from '../data/projects'
import { BatchRecord } from './BatchRecord'
import { GatePass } from './GatePass'
import { NearbyQuery } from './NearbyQuery'
import { RequestPath } from './RequestPath'
import { StepFlow } from './StepFlow'

const visuals: Record<VisualId, { caption: string; content: ReactNode }> = {
  'case-flow': {
    caption: 'Illustration: how a report becomes a case with an outcome.',
    content: (
      <StepFlow
        steps={[
          { title: 'Submit', detail: 'An employee picks a category and describes the concern.' },
          {
            title: 'Choose identity',
            detail: 'Stay anonymous, or share an identity in confidence.',
          },
          {
            title: 'Review',
            detail: 'The report enters central case management.',
            gate: 'Restricted cases need extra authorization',
          },
          { title: 'Act', detail: 'Actions are recorded against the case.' },
          { title: 'Outcome', detail: 'The case closes with its result on record.' },
        ]}
      />
    ),
  },
  'request-path': {
    caption: 'Illustration: one sale passing through the application.',
    content: <RequestPath />,
  },
  'gate-pass': {
    caption: 'Illustration: records kept at the security post.',
    content: <GatePass />,
  },
  'batch-record': {
    caption: 'Illustration: a batch record filling in as work moves along.',
    content: <BatchRecord />,
  },
  nearby: {
    caption: 'From the public MediFind repository, lightly shortened.',
    content: <NearbyQuery />,
  },
  transit: {
    caption: 'Illustration: from raw data to an answer.',
    content: (
      <StepFlow
        steps={[
          { title: 'Collect', detail: 'Structured and unstructured transportation data.' },
          { title: 'Prepare', detail: 'Ingestion and preprocessing.' },
          { title: 'Ask', detail: 'A question in plain language.' },
          { title: 'Report', detail: 'Dynamic analysis and reporting.' },
        ]}
      />
    ),
  },
}

export function ProjectVisual({ id, className = '' }: { id: VisualId; className?: string }) {
  const { caption, content } = visuals[id]
  return (
    <figure className={`flex min-w-0 flex-col ${className}`}>
      <div className="border-line bg-surface rounded-panel flex grow flex-col justify-center border p-5 sm:p-8">
        {content}
      </div>
      <figcaption className="text-muted mt-2.5 text-sm">{caption}</figcaption>
    </figure>
  )
}
