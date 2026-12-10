import type { Mode, TimerSnapshot } from '../../shared/types'
import type { PomMood, PomPose } from './components/Pom'

export const MODES: Record<Mode, { label: string; bg: string; arc: string }> = {
  focus: { label: 'Focus', bg: 'var(--coral)', arc: 'var(--coral-deep)' },
  short: { label: 'Short break', bg: 'var(--mint)', arc: 'var(--mint-deep)' },
  long: { label: 'Long break', bg: 'var(--sky)', arc: 'var(--sky-deep)' }
}

export const MODE_ORDER: Mode[] = ['focus', 'short', 'long']

export function formatClock(ms: number): string {
  const total = Math.ceil(ms / 1000)
  const mm = String(Math.floor(total / 60)).padStart(2, '0')
  const ss = String(total % 60).padStart(2, '0')
  return `${mm}:${ss}`
}

export function statusText(s: TimerSnapshot): string {
  if (s.status === 'running') return 'In progress'
  if (s.status === 'paused') return 'Paused'
  if (s.status === 'done') return 'Done'
  return 'Ready'
}

export function toggleLabel(s: TimerSnapshot): string {
  if (s.status === 'running') return 'Pause'
  if (s.status === 'paused') return 'Resume'
  if (s.status === 'done') {
    if (s.mode !== 'focus') return 'Start focus'
    return s.cycle >= s.sessionsPerCycle ? 'Long break' : 'Start break'
  }
  return 'Start'
}

/** Names where the skip button goes, e.g. "Skip to short break". */
export function skipLabel(s: TimerSnapshot): string {
  return `Skip to ${MODES[s.nextMode].label.toLowerCase()}`
}

export function caption(s: TimerSnapshot): string {
  if (s.mode === 'long') return 'Long break'
  if (s.mode === 'short') return s.cycle > 0 ? `Break after session ${s.cycle}` : 'Short break'
  if (s.status === 'done') return `Session ${s.cycle} of ${s.sessionsPerCycle} done`
  return `Session ${Math.min(s.cycle + 1, s.sessionsPerCycle)} of ${s.sessionsPerCycle}`
}

/** Which pose, face and words Pom shows for the current state. */
export function pomFor(s: TimerSnapshot): { pose: PomPose; mood: PomMood; bubble: string } {
  if (s.status === 'done') {
    return s.mode === 'focus'
      ? { pose: 'cheer', mood: 'joy', bubble: 'Session complete! High five!' }
      : { pose: 'wave', mood: 'smile', bubble: 'Break is over. Ready?' }
  }
  if (s.status === 'running') {
    if (s.mode === 'focus') return { pose: 'study', mood: 'wink', bubble: 'You have got this!' }
    if (s.mode === 'short')
      return { pose: 'mug', mood: 'content', bubble: 'Sip, stretch, breathe.' }
    return { pose: 'hug', mood: 'content', bubble: 'Rest up. You earned it.' }
  }
  return { pose: 'wave', mood: 'smile', bubble: 'Ready when you are!' }
}
