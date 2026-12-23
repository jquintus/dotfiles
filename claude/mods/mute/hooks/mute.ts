import type { Away } from '../types'

export type Muted = Away & { since: number }

const NOTE_TOOL = 'mcp__mute__note'
export const MAX_NOTES = 100
export const MAX_NOTE_CHARS = 2000

export const NOT_AWAY: Away = { since: null, note: '', notes: [] }

// A prompt of one of these kinds is the user talking, so it gets a normal answer.
const USER_KINDS = new Set(['composer', 'bridge', 'sdk', 'slack-ping', 'auto-continuation'])

export function isMuted(away: Away): away is Muted {
  return away.since !== null
}

export function isFromUser(kind: string): boolean {
  return USER_KINDS.has(kind)
}

export function startMute(since: number, note: string): Muted {
  return { since, note, notes: [] }
}

// `timeZone` is for tests. Left out, the time is the machine's local time.
export function formatTime(at: number, timeZone?: string): string {
  return new Date(at).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', timeZone })
}

export function queueNote(away: Away, note: string): { away: Away; reply: string } {
  if (!isMuted(away)) {
    return { away, reply: 'Not muted, so nothing was queued. Tell the user directly.' }
  }
  if (away.notes.length >= MAX_NOTES) {
    return { away, reply: `The queue is full at ${MAX_NOTES} notes, so this one was not queued. Put it in the summary yourself.` }
  }
  const notes = [...away.notes, note.trim().slice(0, MAX_NOTE_CHARS)]

  return { away: { ...away, notes }, reply: `Queued. ${notes.length} waiting for /unmute.` }
}

export function bandText(muted: Muted, timeZone?: string): string {
  return `Muted since ${formatTime(muted.since, timeZone)} · ${muted.notes.length} queued · /unmute`
}

export function instruction(muted: Muted, timeZone?: string): string {
  const lines = [
    `The user is away and has muted this session since ${formatTime(muted.since, timeZone)}.`,
    'Keep working. Handle messages from other sessions and finished tasks as usual, and decide reversible questions yourself.',
    'Do not write status updates for the user: end each turn with no text, or at most one short line.',
    `Record only what the user must see on return with the ${NOTE_TOOL} tool, one short line per call: a decision that is theirs, or something that failed or needs their action.`,
    'Do not queue progress, or state you can read again at the summary. Before queuing a decision, check that the user has not already made it in this conversation.',
    "Never treat silence as approval for anything that needed the user's yes.",
    'A prompt the user types while muted gets a normal answer, and the session stays muted.',
    'When the user runs /unmute you will be asked for one summary.',
  ]
  if (muted.note) lines.splice(1, 0, `The user's note on leaving: "${muted.note}".`)

  return lines.join(' ')
}

export const SUMMARY_PROMPT = "I'm back. What do I need to know?"

// The user never sees this: it rides on the summary prompt as context.
export function summaryRules(muted: Muted, until: number, timeZone?: string): string {
  const lines = [
    `The user is back and this session is unmuted. It was muted from ${formatTime(muted.since, timeZone)} to ${formatTime(until, timeZone)}.`,
    ...(muted.note ? [`The user's note on leaving: "${muted.note}".`] : []),
    '',
    'Write one short summary. The user has not seen your notes below, so the summary must stand without them.',
    'First read the current state of everything you will report. Say what is true now, never what was true when the user left or when a note was queued.',
    'Order:',
    '1. Decisions the user needs to make: the question and your recommendation, in a line or two each.',
    '2. What changed that the user must act on or know.',
    '3. What is still running.',
    'Skip a section that has nothing in it.',
    'A decision the user already made in this conversation is not a question: act on it.',
    'Leave out times and the order things happened, what you checked and how, anything unchanged, anything the user cannot act on, messages nobody asked you to draft, and how your tools work.',
    'From here on, report to the user as usual.',
    '',
    ...(muted.notes.length > 0 ? ['Your notes from the muted time:', ...muted.notes.map(note => `- ${note}`)] : ['You queued no notes.']),
  ]

  return lines.join('\n')
}
