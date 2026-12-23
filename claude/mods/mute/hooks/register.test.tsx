import type { On, PromptSubmitInput } from 'claude-code'
import { type Engine, expect, mock, test } from 'claude-code/testing'

const BAND = {
  plugin: 'mute',
  component: 'AbovePrompt',
  surface: 'terminal',
  props: {
    hasSurvey: false,
    isCollapsed: false,
    isWorking: false,
    maxRows: 10,
    bodyColumns: 80,
    scroll: { offset: 0, bodyRows: 10 },
    view: {},
  },
} as const
const PRESENTATION = { isFullscreen: true, columns: 120 }
const COMPOSER = { kind: 'composer' } as const

// Nothing sits beneath the mod: each hook here stands for the engine.
async function start($: Engine, on: On) {
  const submitted: PromptSubmitInput[] = []
  const clock = mock.clock(on, { now: Date.UTC(2026, 0, 5, 10, 27) })
  const session = mock.session(on)
  on('command.register', (_, e) => ({ value: { command: e.name } }))
  on('tool.register', (_, e) => ({ value: { tool: `mcp__mute__${e.name}` } }))
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  on('prompt.submit', (_, e) => {
    submitted.push(e)

    return { text: e.text, context: e.context }
  })
  on('ui.render', ($, e) => {
    const { Text } = $.ui.resolve(e)

    return <Text>engine</Text>
  })
  await $.session.start({ cwd: '/', surface: 'terminal', isInteractive: true })
  const run = async (command: string, args = '') => (await $.command.run({ command, args, origin: COMPOSER, presentation: PRESENTATION })).text

  return { clock, session, submitted, run }
}

const rowText = (row: { message: { content: unknown } }) => JSON.stringify(row.message.content)

test('mute then unmute', async ($, on) => {
  const { clock, session, submitted, run } = await start($, on)

  expect(await run('unmute')).toBe('Not muted.')
  expect(await run('mute', 'meeting until 11')).toBe('Muted. /unmute for the summary.')
  expect(session.appended()).toHaveLength(1)
  expect(rowText(session.appended()[0]!)).toContain('has muted this session')
  expect(await run('mute')).toContain('Already muted since')

  await clock.advance(75 * 60_000)
  expect(await run('unmute')).toBe('Unmuted. Summary coming.')
  await clock.advance(1000)

  expect(submitted).toHaveLength(1)
  expect(submitted[0]?.origin).toEqual({ kind: 'plugin', name: 'mute', asUser: true })
  expect(submitted[0]?.text).toContain("I'm back")
  expect(submitted[0]?.text).not.toContain('meeting until 11')
  expect(rowText(session.appended()[1]!)).toContain('meeting until 11')
  expect(await run('unmute')).toBe('Not muted.')
})

test('a note queued while muted reaches the summary in a row the user does not see', async ($, on) => {
  const { clock, session, submitted, run } = await start($, on)
  const note = async (text: string) => (await $.tool.run({ tool: 'mcp__mute__note', tool_use_id: 't1', text })).result

  expect(await note('Too early.')).toContain('Not muted')
  await run('mute')
  expect(await note('Choose a region for the bucket.')).toBe('Queued. 1 waiting for /unmute.')
  expect(await note('The build finished.')).toBe('Queued. 2 waiting for /unmute.')
  await run('unmute')
  await clock.advance(1000)

  const rules = rowText(session.appended()[1]!)
  expect(rules).toContain('- Choose a region for the bucket.\\n- The build finished.')
  expect(rules).not.toContain('Too early.')
  expect(submitted[0]?.text).not.toContain('Choose a region')
})

test('the model can mute, with the same answer as /mute', async ($, on) => {
  const { session, run } = await start($, on)
  const muteOn = async (note?: string) => (await $.tool.run({ tool: 'mcp__mute__on', tool_use_id: 't1', note })).result

  expect(await muteOn('back at 9')).toBe('Muted. /unmute for the summary.')
  expect(rowText(session.appended()[0]!)).toContain('back at 9')
  expect(await muteOn()).toContain('Already muted since')
  expect(session.appended()).toHaveLength(1)
  expect(await run('unmute')).toBe('Unmuted. Summary coming.')
})

test('while muted, a prompt that is not from the user carries the reminder', async ($, on) => {
  const { run } = await start($, on)
  const submit = (kind: 'peer' | 'composer' | 'task-notification') => $.prompt.submit({ text: 'hello', wait: false, origin: { kind } })

  expect((await submit('peer')).context).toBeUndefined()
  await run('mute')

  expect((await submit('peer')).context?.[0]).toContain('has muted this session')
  expect((await submit('task-notification')).context?.[0]).toContain('mcp__mute__note')
  expect((await submit('composer')).context).toBeUndefined()
})

test('the band row shows only while muted', async ($, on) => {
  const { run } = await start($, on)
  const band = async () => {
    const ui = await $.ui.mount(BAND)
    const text = (await ui.find({ type: 'Text' }))?.text
    await ui.unmount()

    return text
  }

  expect(await band()).toBe('engine')
  await run('mute')
  expect(await band()).toMatch(/^Muted since \d+:\d\d [AP]M · 0 queued · \/unmute$/)
  await $.tool.run({ tool: 'mcp__mute__note', tool_use_id: 't1', text: 'The build finished.' })
  expect(await band()).toContain('1 queued')
  await run('unmute')
  expect(await band()).toBe('engine')
})

test('state an earlier version stored is declined', async ($, on) => {
  // What the code before a change of shape wrote stays through the reload.
  on('state.get', () => ({ value: { value: { since: 1, queue: ['old'] }, version: 1 } }))
  const { run } = await start($, on)
  const ui = await $.ui.mount(BAND)

  expect((await ui.find({ type: 'Text' }))?.text).toBe('engine')
  expect(await run('unmute')).toBe('Not muted.')
  await ui.unmount()
})
