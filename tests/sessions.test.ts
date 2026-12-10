import { mkdtempSync, rmSync, writeFileSync } from 'fs'
import { tmpdir } from 'os'
import { join } from 'path'
import { afterEach, describe, expect, it } from 'vitest'
import { SessionStore } from '../src/main/sessions'

const dirs: string[] = []
function tmpFile(): string {
  const dir = mkdtempSync(join(tmpdir(), 'pomodoro-'))
  dirs.push(dir)
  return join(dir, 'sessions.json')
}
afterEach(() => dirs.splice(0).forEach((d) => rmSync(d, { recursive: true, force: true })))

describe('SessionStore', () => {
  it('saves sessions and reloads them', () => {
    const file = tmpFile()
    const now = new Date(2026, 11, 10, 15, 0).getTime()
    new SessionStore(file).add({
      startedAt: now - 25 * 60_000,
      endedAt: now,
      durationMs: 25 * 60_000
    })
    expect(new SessionStore(file).today(now)).toEqual({ sessions: 1, minutes: 25 })
  })

  it('only counts today', () => {
    const store = new SessionStore(tmpFile())
    const now = new Date(2026, 11, 10, 15, 0).getTime()
    const yesterday = now - 24 * 60 * 60_000
    store.add({ startedAt: yesterday - 1, endedAt: yesterday, durationMs: 25 * 60_000 })
    store.add({ startedAt: now - 1, endedAt: now, durationMs: 25 * 60_000 })
    expect(store.today(now).sessions).toBe(1)
  })

  it('survives a corrupt file', () => {
    const file = tmpFile()
    writeFileSync(file, '{not json')
    expect(new SessionStore(file).today()).toEqual({ sessions: 0, minutes: 0 })
  })
})
