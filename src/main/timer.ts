import type { Mode, Status, TimerSnapshot } from '../shared/types'

export const DEFAULT_DURATIONS: Record<Mode, number> = {
  focus: 25 * 60_000,
  short: 5 * 60_000,
  long: 15 * 60_000
}

export interface TimerConfig {
  durations: Record<Mode, number>
  sessionsPerCycle: number
}

export const DEFAULT_CONFIG: TimerConfig = { durations: DEFAULT_DURATIONS, sessionsPerCycle: 4 }

export interface CompletedEvent {
  mode: Mode
  startedAt: number
  endedAt: number
  durationMs: number
}

/**
 * The timer is a state machine that stores an end timestamp, not a counter.
 * Throttled or sleeping timers can never make it drift: every read recomputes
 * the remaining time from the clock.
 */
export class Timer {
  private mode: Mode = 'focus'
  private status: Status = 'idle'
  private remainingMs: number
  private endsAt = 0
  private cycle = 0
  private startedAt = 0

  private durations: Record<Mode, number>
  private sessionsPerCycle: number

  constructor(
    private readonly now: () => number = Date.now,
    config: TimerConfig = DEFAULT_CONFIG
  ) {
    this.durations = config.durations
    this.sessionsPerCycle = config.sessionsPerCycle
    this.remainingMs = this.durations[this.mode]
  }

  /** Apply new settings. A session in progress keeps its time; an idle one adopts the new length. */
  configure(config: TimerConfig): void {
    this.durations = config.durations
    this.sessionsPerCycle = config.sessionsPerCycle
    this.cycle = Math.min(this.cycle, this.sessionsPerCycle)
    if (this.status === 'idle') this.remainingMs = this.durations[this.mode]
  }

  snapshot(): TimerSnapshot {
    const remaining =
      this.status === 'running' ? Math.max(0, this.endsAt - this.now()) : this.remainingMs
    return {
      mode: this.mode,
      status: this.status,
      remainingMs: remaining,
      totalMs: this.durations[this.mode],
      cycle: this.cycle,
      sessionsPerCycle: this.sessionsPerCycle,
      nextMode: this.nextMode()
    }
  }

  start(): void {
    if (this.status === 'running') return
    if (this.status === 'done') this.moveTo(this.nextMode())
    if (this.status === 'idle') this.startedAt = this.now()
    this.endsAt = this.now() + this.remainingMs
    this.status = 'running'
  }

  pause(): void {
    if (this.status !== 'running') return
    this.remainingMs = Math.max(0, this.endsAt - this.now())
    this.status = 'paused'
  }

  toggle(): void {
    if (this.status === 'running') this.pause()
    else this.start()
  }

  reset(): void {
    this.moveTo(this.mode)
  }

  setMode(mode: Mode): void {
    console.log('current mode: ', this.mode, 'next mode: ', mode, 'status: ', this.status)
    if (mode === this.mode && this.status === 'idle') return
    if (this.mode === 'long' && mode !== 'long') this.cycle = 0
    this.moveTo(mode)
  }

  /** Finished a focus session and want no break: back to a fresh focus session. */
  skipBreak(): void {
    if (this.mode !== 'focus' || this.status !== 'done') return
    if (this.cycle >= this.sessionsPerCycle) this.cycle = 0
    this.moveTo('focus')
  }

  /** Jump to the next mode without counting the current session. */
  skip(): void {
    this.setMode(this.nextMode())
  }

  /** Call often. Returns an event once, at the moment a session finishes. */
  tick(): CompletedEvent | null {
    if (this.status !== 'running' || this.now() < this.endsAt) return null
    const event: CompletedEvent = {
      mode: this.mode,
      startedAt: this.startedAt,
      endedAt: this.now(),
      durationMs: this.durations[this.mode]
    }
    this.remainingMs = 0
    this.status = 'done'
    if (this.mode === 'focus') this.cycle = Math.min(this.cycle + 1, this.sessionsPerCycle)
    return event
  }

  private nextMode(): Mode {
    if (this.mode === 'focus') return this.cycle >= this.sessionsPerCycle ? 'long' : 'short'
    return 'focus'
  }

  private moveTo(mode: Mode): void {
    if (this.mode === 'long' && mode === 'focus') this.cycle = 0
    this.mode = mode
    this.status = 'idle'
    this.remainingMs = this.durations[mode]
  }
}
