export type Mode = 'focus' | 'short' | 'long'
export type Status = 'idle' | 'running' | 'paused' | 'done'

/** What the UI needs to draw the timer. Sent from the main process every second. */
export interface TimerSnapshot {
  mode: Mode
  status: Status
  remainingMs: number
  totalMs: number
  /** Focus sessions finished in the current cycle, 0 to 4. */
  cycle: number
}

export type TimerCommand =
  { type: 'toggle' } | { type: 'reset' } | { type: 'skip' } | { type: 'setMode'; mode: Mode }

export interface TodayStats {
  sessions: number
  minutes: number
}

export interface PomodoroApi {
  getState: () => Promise<TimerSnapshot>
  send: (command: TimerCommand) => Promise<TimerSnapshot>
  onState: (callback: (snapshot: TimerSnapshot) => void) => () => void
  getToday: () => Promise<TodayStats>
  onToday: (callback: (stats: TodayStats) => void) => () => void
}

export const SESSIONS_PER_CYCLE = 4
