import { expect, test } from 'claude-code/testing'

import { bandText, instruction, isFromUser, MAX_NOTE_CHARS, MAX_NOTES, type Muted, NOT_AWAY, queueNote, startMute, summaryRules } from './mute'

const at = (hour: number, minute: number) => Date.UTC(2026, 0, 5, hour, minute)
const muted: Muted = {
  since: at(10, 27),
  note: 'meeting until 11',
  notes: [
    'The build finished.',
    'Choose a region for the bucket.',
  ],
}

test('the band says since when and how much is queued', () => {
  expect(bandText(muted, 'UTC')).toBe('Muted since 10:27 AM · 2 queued · /unmute')
  expect(bandText(startMute(at(15, 5), ''), 'UTC')).toBe('Muted since 3:05 PM · 0 queued · /unmute')
})

test('the instruction names the time, the note and the tool', () => {
  const text = instruction(muted, 'UTC')

  expect(text).toContain('muted this session since 10:27 AM')
  expect(text).toContain('"meeting until 11"')
  expect(text).toContain('mcp__mute__note')
  expect(instruction(startMute(at(10, 27), ''), 'UTC')).not.toContain('note on leaving')
})

test('a note queues only while muted', () => {
  const queued = queueNote(muted, '  A test failed.  ')

  expect(queued.away.notes).toHaveLength(3)
  expect(queued.away.notes[2]).toBe('A test failed.')
  expect(queued.reply).toBe('Queued. 3 waiting for /unmute.')

  const refused = queueNote(NOT_AWAY, 'A test failed.')

  expect(refused.away).toBe(NOT_AWAY)
  expect(refused.reply).toContain('Not muted')
})

test('the queue and each note are capped', () => {
  const long = queueNote(muted, 'x'.repeat(MAX_NOTE_CHARS + 50))

  expect(long.away.notes[2]).toHaveLength(MAX_NOTE_CHARS)

  const full: Muted = { ...muted, notes: Array.from({ length: MAX_NOTES }, () => 'x') }
  const refused = queueNote(full, 'One more.')

  expect(refused.away).toBe(full)
  expect(refused.reply).toContain('full')
})

test('the summary rules carry the muted time, the leaving note and the notes in order', () => {
  const text = summaryRules(muted, at(11, 42), 'UTC')

  expect(text).toContain('muted from 10:27 AM to 11:42 AM')
  expect(text).toContain('"meeting until 11"')
  expect(text).toContain('- The build finished.\n- Choose a region for the bucket.')
  expect(summaryRules(startMute(at(10, 27), ''), at(11, 42), 'UTC')).toContain('You queued no notes.')
})

test('only the user prompts count as the user talking', () => {
  expect(isFromUser('composer')).toBe(true)
  expect(isFromUser('bridge')).toBe(true)
  expect(isFromUser('peer')).toBe(false)
  expect(isFromUser('task-notification')).toBe(false)
  expect(isFromUser('scheduled-trigger')).toBe(false)
  expect(isFromUser('plugin')).toBe(false)
})
