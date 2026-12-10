import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'fs'
import { dirname } from 'path'
import { DEFAULT_SETTINGS, type Settings } from '../shared/types'

function clampInt(value: unknown, min: number, max: number, fallback: number): number {
  const n = typeof value === 'number' ? Math.round(value) : NaN
  return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : fallback
}

function bool(value: unknown, fallback: boolean): boolean {
  return typeof value === 'boolean' ? value : fallback
}

/** Never trust what is on disk or comes over IPC: fill gaps with defaults and clamp numbers. */
export function sanitizeSettings(input: Partial<Settings> | null | undefined): Settings {
  const d = DEFAULT_SETTINGS
  const s = input ?? {}
  return {
    focusMin: clampInt(s.focusMin, 1, 120, d.focusMin),
    shortMin: clampInt(s.shortMin, 1, 60, d.shortMin),
    longMin: clampInt(s.longMin, 1, 90, d.longMin),
    sessionsPerCycle: clampInt(s.sessionsPerCycle, 2, 8, d.sessionsPerCycle),
    menuBarCountdown: bool(s.menuBarCountdown, d.menuBarCountdown),
    notify: bool(s.notify, d.notify),
    sound: bool(s.sound, d.sound),
    autoStart: bool(s.autoStart, d.autoStart),
    launchAtLogin: bool(s.launchAtLogin, d.launchAtLogin)
  }
}

export class SettingsStore {
  private settings: Settings = { ...DEFAULT_SETTINGS }

  constructor(private readonly file: string) {
    if (existsSync(file)) {
      try {
        this.settings = sanitizeSettings(JSON.parse(readFileSync(file, 'utf8')))
      } catch {
        // Corrupt file: fall back to defaults and overwrite on the next save.
      }
    }
  }

  get(): Settings {
    return this.settings
  }

  save(next: Partial<Settings>): Settings {
    this.settings = sanitizeSettings({ ...this.settings, ...next })
    mkdirSync(dirname(this.file), { recursive: true })
    writeFileSync(this.file, JSON.stringify(this.settings, null, 2))
    return this.settings
  }
}
