import { atom, read, update } from 'claude-code'
import type { EngineInterface, Register } from 'claude-code'

import { bandText, formatTime, instruction, isFromUser, isMuted, NOT_AWAY, queueNote, startMute, SUMMARY_PROMPT, summaryRules } from './mute'

// Change the tag when the stored fields change: it declines what an earlier
// version stored, which outlives a reload. Each write is kept with the
// conversation (`lasts`), so a resumed session is still muted.
const away = atom({ plugin: 'mute', key: 'away' } as const, NOT_AWAY, { shape: 'away-2' })

// A row the model reads and the user does not see. It joins a running turn
// at its next request, or the next turn when the session is idle.
async function tellModel($: EngineInterface, text: string): Promise<boolean> {
  try {
    const appended = await $.session.append({ message: { type: 'user', content: [{ type: 'text', text }] } })

    return !('deny' in appended)
  } catch {
    // Some runs take no rows from a mod.
    return false
  }
}

// A prompt submitted from inside a command's own hook is refused, since it
// would wait on the turn that hook holds. The summary goes out once the hook
// has returned.
const AFTER_COMMAND_MS = 100

async function mute($: EngineInterface, note: string): Promise<string> {
  const current = await read($, away)
  if (isMuted(current)) return `Already muted since ${formatTime(current.since)}. /unmute for the summary.`

  const muted = startMute(await $.clock.now(), note.trim())
  await update($, away, () => muted, { lasts: 'transcript' })
  await tellModel($, instruction(muted))

  return 'Muted. /unmute for the summary.'
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.command.register({
      name: 'mute',
      description: 'Go quiet while you are away: work continues and updates queue for /unmute',
      argumentHint: '[note]',
      immediate: true,
    })
    await $.command.register({
      name: 'unmute',
      description: 'You are back: one summary of what happened while muted',
      immediate: true,
    })
    await $.tool.register({
      name: 'on',
      description:
        'Mute this session, as the user typing /mute does: work continues, nothing is written for the user to read, and updates queue for one summary. Call it only when the user asked you to mute the session. Only the user unmutes, with /unmute.',
      inputSchema: {
        type: 'object',
        properties: {
          note: { type: 'string', description: 'Why the user is away or when they expect to be back, if they said.' },
        },
        additionalProperties: false,
      },
      isDeferred: false,
    })
    await $.tool.register({
      name: 'note',
      description:
        `Queue one item the user must see on return, while this session is muted: a decision that is theirs, or something that failed or needs their action. One item per call. The user never reads a note: it feeds the one summary written at /unmute. Do not queue progress, or state you can read again at the summary. When the session is not muted it queues nothing.`,
      inputSchema: {
        type: 'object',
        properties: {
          text: { type: 'string', description: 'The item.' },
        },
        required: ['text'],
        additionalProperties: false,
      },
      isDeferred: false,
    })

    return next(e)
  })

  on('command.run', { command: 'mute' }, async ($, e) => ({ text: await mute($, e.args) }))

  on('tool.run', { tool: 'mcp__mute__on' }, async ($, e) => ({ result: await mute($, typeof e.note === 'string' ? e.note : '') }))

  on('command.run', { command: 'unmute' }, async $ => {
    const current = await read($, away)
    if (!isMuted(current)) return { text: 'Not muted.' }

    // A note can land between the read and the write, so the summary uses
    // what the write replaced.
    let ended = current
    await update($, away, latest => {
      if (isMuted(latest)) ended = latest

      return NOT_AWAY
    }, { lasts: 'transcript' })
    const rules = summaryRules(ended, await $.clock.now())
    const isToldUnseen = await tellModel($, rules)
    const prompt = isToldUnseen ? SUMMARY_PROMPT : `${SUMMARY_PROMPT}\n\n${rules}`
    $.clock.after(AFTER_COMMAND_MS, () => {
      $.prompt.submit({ text: prompt, asUser: true }).catch(() => $.ui.toast('The summary prompt was refused. Ask for a summary of the muted time.'))
    })

    return { text: 'Unmuted. Summary coming.' }
  })

  on('tool.run', { tool: 'mcp__mute__note' }, async ($, e) => {
    const text = e.text
    if (typeof text !== 'string' || !text.trim()) return { deny: 'Give the item as `text`.' }

    const current = await read($, away)
    if (!isMuted(current)) return { result: queueNote(current, text).reply }

    let reply = ''
    await update($, away, latest => {
      const queued = queueNote(latest, text)
      reply = queued.reply

      return queued.away
    }, { lasts: 'transcript' })

    return { result: reply }
  })

  on('prompt.submit', async ($, e, next) => {
    const current = await read($, away)
    if (!isMuted(current) || isFromUser(e.origin.kind)) return next(e)

    return next({ ...e, context: [...(e.context ?? []), instruction(current)] })
  }).catch(($, e, next) => next(e))

  on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    const current = await read($, away)
    if (e.props.hasSurvey || !isMuted(current)) return next(e)

    const { Box, Text } = $.ui.resolve(e)

    return (
      <Box>
        <Text dimColor>{bandText(current)}</Text>
      </Box>
    )
  })
}
