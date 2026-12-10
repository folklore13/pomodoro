export type Mode = 'focus' | 'short' | 'long'
export type Status = 'idle' | 'running' | 'paused' | 'done'

/** What the UI needs to draw the timer. Sent from the main process every second. */
export interface TimerSnapshot {
  mode: Mode
  status: Status
  remainingMs: number
  totalMs: number
  /** Focus sessions finished in the current cycle. */
  cycle: number
  sessionsPerCycle: number
  /** Where a skip goes from here. */
  nextMode: Mode
}

export type TimerCommand =
  | { type: 'toggle' }
  | { type: 'reset' }
  | { type: 'skip' }
  /** After a finished focus session: go straight back to focus without taking the break. */
  | { type: 'skipBreak' }
  | { type: 'setMode'; mode: Mode }

export interface TodayStats {
  sessions: number
  minutes: number
}

export interface Settings {
  focusMin: number
  shortMin: number
  longMin: number
  sessionsPerCycle: number
  menuBarCountdown: boolean
  notify: boolean
  sound: boolean
  autoStart: boolean
  launchAtLogin: boolean
}

export const DEFAULT_SETTINGS: Settings = {
  focusMin: 25,
  shortMin: 5,
  longMin: 15,
  sessionsPerCycle: 4,
  menuBarCountdown: true,
  notify: true,
  sound: false,
  autoStart: false,
  launchAtLogin: false
}

export type View = 'timer' | 'settings'

export interface PomodoroApi {
  getState: () => Promise<TimerSnapshot>
  send: (command: TimerCommand) => Promise<TimerSnapshot>
  onState: (callback: (snapshot: TimerSnapshot) => void) => () => void
  /** Fires once when a session finishes. Used to play the sound. */
  onCompleted: (callback: (mode: Mode) => void) => () => void
  getToday: () => Promise<TodayStats>
  onToday: (callback: (stats: TodayStats) => void) => () => void
  getSettings: () => Promise<Settings>
  saveSettings: (settings: Settings) => Promise<Settings>
  onSettings: (callback: (settings: Settings) => void) => () => void
  /** The tray menu can ask the main window to open a screen. */
  onNavigate: (callback: (view: View) => void) => () => void
  openMain: (view?: View) => void
  quit: () => void
}
