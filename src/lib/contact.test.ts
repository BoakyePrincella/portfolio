import { afterEach, describe, expect, it, vi } from 'vitest'
import { isTopic, mailtoLink, sendMessage, type ContactMessage } from './contact'

const message: ContactMessage = {
  name: 'Ama & Co',
  email: 'ama@example.com',
  topic: 'cv',
  message: 'Hello\nPlease share it.',
}

const answerWith = (body: unknown, status = 200) => {
  const fetch = vi.fn(async (_url: string, _init: RequestInit) => Response.json(body, { status }))
  vi.stubGlobal('fetch', fetch)
  return fetch
}

afterEach(() => vi.unstubAllGlobals())

describe('sendMessage', () => {
  it('sends the key, the reply address and the message', async () => {
    const fetch = answerWith({ success: true })
    await sendMessage(message, 'test-key')
    const sent = JSON.parse(String(fetch.mock.calls[0]?.[1].body))
    expect(sent).toMatchObject({
      access_key: 'test-key',
      email: 'ama@example.com',
      topic: 'A copy of your CV',
      message: message.message,
    })
  })

  it('never reports success unless the service confirms it', async () => {
    answerWith({ success: false, message: 'Invalid key' }, 400)
    await expect(sendMessage(message, 'bad')).rejects.toThrow('Invalid key')
    answerWith({ success: false })
    await expect(sendMessage(message, 'bad')).rejects.toThrow()
    answerWith({})
    await expect(sendMessage(message, 'bad')).rejects.toThrow()
  })
})

describe('mailtoLink', () => {
  it('encodes everything the visitor typed', () => {
    const url = new URL(mailtoLink(message))
    expect(url.searchParams.get('subject')).toBe('Portfolio: A copy of your CV (Ama & Co)')
    expect(url.searchParams.get('body')).toContain('Hello\nPlease share it.')
  })
})

it('recognises only real topics', () => {
  expect(isTopic('cv')).toBe(true)
  expect(isTopic('constructor')).toBe(false)
  expect(isTopic(undefined)).toBe(false)
})
