export type Away = {
  since: number | null
  note: string
  notes: string[]
}

declare module 'claude-code' {
  interface PluginState {
    mute: { away: Shaped<Away> }
  }
  interface McpToolInputs {
    mcp__mute__on: { note?: string }
    mcp__mute__note: { text: string }
  }
}
