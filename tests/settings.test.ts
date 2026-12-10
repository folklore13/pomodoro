import { mkdtempSync, rmSync, writeFileSync } from 'fs'
import { tmpdir } from 'os'
import { join } from 'path'
import { afterEach, describe, expect, it } from 'vitest'
import { SettingsStore, sanitizeSettings } from '../src/main/settings'
import { DEFAULT_SETTINGS } from '../src/shared/types'

const dirs: string[] = []
function tmpFile(): string {
  const dir = mkdtempSync(join(tmpdir(), 'pomodoro-'))
  dirs.push(dir)
  return join(dir, 'settings.json')
}
afterEach(() => dirs.splice(0).forEach((d) => rmSync(d, { recursive: true, force: true })))

describe('settings', () => {
  it('uses defaults when there is no file', () => {
    expect(new SettingsStore(tmpFile()).get()).toEqual(DEFAULT_SETTINGS)
  })

  it('saves and reloads', () => {
    const file = tmpFile()
    new SettingsStore(file).save({ focusMin: 50, sound: true })
    expect(new SettingsStore(file).get()).toMatchObject({ focusMin: 50, sound: true, shortMin: 5 })
  })

  it('clamps out-of-range numbers and ignores bad types', () => {
    const s = sanitizeSettings({
      focusMin: 9999,
      shortMin: -3,
      sessionsPerCycle: 1,
      notify: 'yes' as unknown as boolean
    })
    expect(s).toMatchObject({ focusMin: 120, shortMin: 1, sessionsPerCycle: 2, notify: true })
  })

  it('survives a corrupt file', () => {
    const file = tmpFile()
    writeFileSync(file, '{oops')
    expect(new SettingsStore(file).get()).toEqual(DEFAULT_SETTINGS)
  })
})
