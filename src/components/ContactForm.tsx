import { CircleCheck, Send } from 'lucide-react'
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { useLocation } from 'react-router'
import { profile } from '../data/profile'
import {
  formKey,
  isTopic,
  mailtoLink,
  sendMessage,
  topics,
  type ContactMessage,
  type Topic,
} from '../lib/contact'
import { buttonClass } from './Button'

type Status = 'idle' | 'sending' | 'sent' | 'failed'

const empty: ContactMessage = { name: '', email: '', topic: 'role', message: '' }

const fieldClass =
  'bg-surface text-ink border-[color-mix(in_oklab,var(--ink)_50%,transparent)] hover:border-ink mt-1.5 block w-full rounded-md border px-3.5 py-2.5 text-base transition-colors'

export function ContactForm() {
  const [values, setValues] = useState(empty)
  const [status, setStatus] = useState<Status>('idle')
  const trap = useRef<HTMLInputElement>(null)
  const { state, key } = useLocation()

  // "Request CV" links arrive here with the topic already chosen.
  useEffect(() => {
    const topic: unknown = state?.topic
    if (!isTopic(topic)) return
    setStatus('idle')
    setValues((current) => ({
      ...current,
      topic,
      message:
        current.message || (topic === 'cv' ? 'Hello Princella, please send me your CV.' : ''),
    }))
  }, [state, key])

  const change = (field: keyof ContactMessage) => (event: { target: { value: string } }) =>
    setValues((current) => ({ ...current, [field]: event.target.value }))

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    // Hidden from people. Only automated spam fills it in.
    if (trap.current?.value || status === 'sending') return
    if (!formKey) {
      window.location.href = mailtoLink(values)
      return
    }
    setStatus('sending')
    try {
      await sendMessage(values)
      setStatus('sent')
      setValues(empty)
    } catch {
      setStatus('failed')
    }
  }

  if (status === 'sent') return <Sent onReset={() => setStatus('idle')} />

  return (
    <form
      onSubmit={submit}
      className="bg-surface border-line border rounded-panel grid gap-5 p-6 sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Your name">
          <input
            name="name"
            autoComplete="name"
            required
            maxLength={100}
            value={values.name}
            onChange={change('name')}
            className={fieldClass}
          />
        </Field>
        <Field label="Your email">
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={200}
            value={values.email}
            onChange={change('email')}
            className={fieldClass}
          />
        </Field>
      </div>
      <Field label="What is it about?">
        <select
          name="topic"
          value={values.topic}
          onChange={change('topic')}
          className={`${fieldClass} min-h-12`}
        >
          {(Object.keys(topics) as Topic[]).map((topic) => (
            <option key={topic} value={topic}>
              {topics[topic]}
            </option>
          ))}
        </select>
      </Field>
      <Field label="Message">
        <textarea
          name="message"
          required
          rows={5}
          maxLength={5000}
          value={values.message}
          onChange={change('message')}
          className={`${fieldClass} resize-y`}
        />
      </Field>
      <input
        ref={trap}
        name="website"
        tabIndex={-1}
        aria-hidden
        autoComplete="off"
        className="hidden"
      />
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
        <button
          type="submit"
          disabled={status === 'sending'}
          className={`${buttonClass('primary')} disabled:cursor-wait disabled:opacity-70`}
        >
          <Send size={17} aria-hidden />
          {status === 'sending'
            ? 'Sending…'
            : formKey
              ? 'Send message'
              : 'Continue in your email app'}
        </button>
        {!formKey && (
          <p className="text-muted text-sm">This opens your email with the message filled in.</p>
        )}
      </div>
      <p role="alert" className={status === 'failed' ? 'font-medium' : 'sr-only'}>
        {status === 'failed' && (
          <>
            Your message wasn’t sent. Try again, or{' '}
            <a href={mailtoLink(values)} className="link">
              send it by email
            </a>{' '}
            instead. Nothing you typed has been lost.
          </>
        )}
      </p>
    </form>
  )
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block font-medium">
      {label}
      {children}
    </label>
  )
}

function Sent({ onReset }: { onReset: () => void }) {
  const heading = useRef<HTMLHeadingElement>(null)
  useEffect(() => heading.current?.focus({ preventScroll: true }), [])
  return (
    <div className="bg-surface border-line border rounded-panel p-6 sm:p-8">
      <CircleCheck size={36} aria-hidden className="text-accent" />
      <h3 ref={heading} tabIndex={-1} className="text-heading mt-4">
        Message sent
      </h3>
      <p className="text-muted mt-2 mb-6">
        Thank you. {profile.name.split(' ')[0]} will reply to the email address you gave.
      </p>
      <button type="button" onClick={onReset} className={buttonClass('secondary')}>
        Send another message
      </button>
    </div>
  )
}
