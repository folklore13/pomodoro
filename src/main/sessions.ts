import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'fs'
import { dirname } from 'path'
import type { TodayStats } from '../shared/types'

export interface SessionRecord {
  startedAt: number
  endedAt: number
  durationMs: number
}

/**
 * Every finished focus session is saved with its timestamps. Streaks and weekly
 * stats can later be computed from this list, so we never lose history.
 */
export class SessionStore {
  private sessions: SessionRecord[] = []

  constructor(private readonly file: string) {
    if (existsSync(file)) {
      try {
        const parsed: unknown = JSON.parse(readFileSync(file, 'utf8'))
        if (Array.isArray(parsed)) this.sessions = parsed as SessionRecord[]
      } catch {
        // A corrupt file should not stop the app. Start fresh; the old file is overwritten on the next save.
      }
    }
  }

  add(record: SessionRecord): void {
    this.sessions.push(record)
    mkdirSync(dirname(this.file), { recursive: true })
    writeFileSync(this.file, JSON.stringify(this.sessions, null, 2))
  }

  today(now: number = Date.now()): TodayStats {
    const start = new Date(now)
    start.setHours(0, 0, 0, 0)
    const todays = this.sessions.filter((s) => s.endedAt >= start.getTime())
    const ms = todays.reduce((sum, s) => sum + s.durationMs, 0)
    return { sessions: todays.length, minutes: Math.round(ms / 60_000) }
  }
}
