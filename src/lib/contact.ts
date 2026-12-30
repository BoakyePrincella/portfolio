import { profile } from '../data/profile'

/**
 * Messages are delivered by Web3Forms (https://web3forms.com). The key only identifies which
 * inbox to deliver to and is designed to be public. Without one, the form falls back to email.
 */
export const formKey: string = import.meta.env.VITE_CONTACT_FORM_KEY ?? ''

export const topics = {
  role: 'A job or role',
  project: 'A project I need built',
  cv: 'A copy of your CV',
  other: 'Something else',
} as const

export type Topic = keyof typeof topics

export const isTopic = (value: unknown): value is Topic =>
  typeof value === 'string' && Object.hasOwn(topics, value)

export interface ContactMessage {
  name: string
  email: string
  topic: Topic
  message: string
}

const subjectFor = ({ name, topic }: ContactMessage) => `Portfolio: ${topics[topic]} (${name})`

/** Resolves only when the service confirms it accepted the message. Throws otherwise. */
export async function sendMessage(message: ContactMessage, key = formKey): Promise<void> {
  const response = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      access_key: key,
      subject: subjectFor(message),
      from_name: 'Portfolio contact form',
      name: message.name,
      email: message.email,
      topic: topics[message.topic],
      message: message.message,
    }),
    signal: AbortSignal.timeout(20_000),
  })
  const result: { success?: boolean; message?: string } = await response.json()
  if (!response.ok || result.success !== true) {
    throw new Error(result.message ?? `The form service answered ${response.status}`)
  }
}

export function mailtoLink(message: ContactMessage): string {
  const body = `${message.message}\n\n${message.name}\n${message.email}`
  return `mailto:${profile.email}?subject=${encodeURIComponent(subjectFor(message))}&body=${encodeURIComponent(body)}`
}
