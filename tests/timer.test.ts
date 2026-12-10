import { describe, expect, it } from 'vitest'
import { Timer, type TimerConfig } from '../src/main/timer'

const MIN = 60_000

function setup(config?: TimerConfig): { timer: Timer; advance: (ms: number) => number } {
  let t = 1_000_000
  const timer = new Timer(() => t, config)
  return { timer, advance: (ms: number) => (t += ms) }
}

describe('Timer', () => {
  it('starts idle on a full focus session', () => {
    const { timer } = setup()
    expect(timer.snapshot()).toMatchObject({ mode: 'focus', status: 'idle', remainingMs: 25 * MIN })
  })

  it('counts down from the clock, not from ticks', () => {
    const { timer, advance } = setup()
    timer.start()
    advance(10 * MIN) // no ticks in between, like a throttled hidden window
    expect(timer.snapshot().remainingMs).toBe(15 * MIN)
  })

  it('pauses and resumes without losing time', () => {
    const { timer, advance } = setup()
    timer.start()
    advance(5 * MIN)
    timer.pause()
    advance(60 * MIN)
    expect(timer.snapshot()).toMatchObject({ status: 'paused', remainingMs: 20 * MIN })
    timer.start()
    advance(MIN)
    expect(timer.snapshot().remainingMs).toBe(19 * MIN)
  })

  it('reports completion once and counts the focus session', () => {
    const { timer, advance } = setup()
    timer.start()
    advance(25 * MIN)
    const done = timer.tick()
    expect(done).toMatchObject({ mode: 'focus', durationMs: 25 * MIN })
    expect(timer.tick()).toBeNull()
    expect(timer.snapshot()).toMatchObject({ status: 'done', remainingMs: 0, cycle: 1 })
  })

  it('moves to a short break, then back to focus', () => {
    const { timer, advance } = setup()
    timer.start()
    advance(25 * MIN)
    timer.tick()
    timer.start()
    expect(timer.snapshot()).toMatchObject({
      mode: 'short',
      status: 'running',
      remainingMs: 5 * MIN
    })
    advance(5 * MIN)
    timer.tick()
    timer.start()
    expect(timer.snapshot()).toMatchObject({ mode: 'focus', status: 'running' })
  })

  it('gives a long break after four focus sessions, then resets the cycle', () => {
    const { timer, advance } = setup()
    for (let i = 0; i < 4; i++) {
      timer.start()
      advance(25 * MIN)
      timer.tick()
      if (i < 3) {
        timer.start()
        advance(5 * MIN)
        timer.tick()
      }
    }
    expect(timer.snapshot().cycle).toBe(4)
    timer.start()
    expect(timer.snapshot()).toMatchObject({ mode: 'long', remainingMs: 15 * MIN })
    advance(15 * MIN)
    timer.tick()
    timer.start()
    expect(timer.snapshot()).toMatchObject({ mode: 'focus', cycle: 0 })
  })

  it('does not count a skipped focus session', () => {
    const { timer, advance } = setup()
    timer.start()
    advance(10 * MIN)
    timer.skip()
    expect(timer.snapshot()).toMatchObject({ mode: 'short', status: 'idle', cycle: 0 })
  })

  it('reports where a skip will go', () => {
    const { timer, advance } = setup({
      durations: { focus: 25 * MIN, short: 5 * MIN, long: 15 * MIN },
      sessionsPerCycle: 2
    })
    expect(timer.snapshot().nextMode).toBe('short')
    timer.skip()
    expect(timer.snapshot()).toMatchObject({ mode: 'short', nextMode: 'focus' })
    timer.skip()
    timer.start()
    advance(25 * MIN)
    timer.tick()
    timer.skipBreak()
    timer.start()
    advance(25 * MIN)
    timer.tick()
    // Second focus session of two done: the next stop is the long break.
    expect(timer.snapshot()).toMatchObject({ mode: 'focus', status: 'done', nextMode: 'long' })
    timer.skip()
    expect(timer.snapshot()).toMatchObject({ mode: 'long', nextMode: 'focus' })
  })

  it('resets the current session', () => {
    const { timer, advance } = setup()
    timer.start()
    advance(3 * MIN)
    timer.reset()
    expect(timer.snapshot()).toMatchObject({ mode: 'focus', status: 'idle', remainingMs: 25 * MIN })
  })

  it('skips the break after a focus session and starts a fresh focus', () => {
    const { timer, advance } = setup()
    timer.start()
    advance(25 * MIN)
    timer.tick()
    timer.skipBreak()
    expect(timer.snapshot()).toMatchObject({ mode: 'focus', status: 'idle', cycle: 1 })
  })

  it('uses custom lengths and a custom cycle length', () => {
    const { timer, advance } = setup({
      durations: { focus: 10 * MIN, short: 2 * MIN, long: 7 * MIN },
      sessionsPerCycle: 2
    })
    expect(timer.snapshot()).toMatchObject({ remainingMs: 10 * MIN, sessionsPerCycle: 2 })
    timer.start()
    advance(10 * MIN)
    timer.tick()
    timer.start()
    advance(2 * MIN)
    timer.tick()
    timer.start()
    advance(10 * MIN)
    timer.tick()
    timer.start()
    expect(timer.snapshot()).toMatchObject({ mode: 'long', remainingMs: 7 * MIN })
  })

  it('applies new lengths to an idle timer but not to one that is running', () => {
    const { timer, advance } = setup()
    const next: TimerConfig = {
      durations: { focus: 40 * MIN, short: 5 * MIN, long: 15 * MIN },
      sessionsPerCycle: 4
    }
    timer.configure(next)
    expect(timer.snapshot().remainingMs).toBe(40 * MIN)
    timer.start()
    advance(MIN)
    timer.configure({ ...next, durations: { ...next.durations, focus: 20 * MIN } })
    expect(timer.snapshot().remainingMs).toBe(39 * MIN)
  })
})
