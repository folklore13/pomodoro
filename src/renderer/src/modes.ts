import type { Mode } from '../../shared/types'

export const MODES: Record<Mode, { label: string; bg: string; arc: string }> = {
  focus: { label: 'Focus', bg: 'var(--sky)', arc: 'var(--sky-deep)' },
  short: { label: 'Short break', bg: 'var(--mint)', arc: 'var(--mint-deep)' },
  long: { label: 'Long break', bg: 'var(--lilac)', arc: 'var(--lilac-deep)' }
}

export const MODE_ORDER: Mode[] = ['focus', 'short', 'long']

export function formatClock(ms: number): string {
  const total = Math.ceil(ms / 1000)
  const mm = String(Math.floor(total / 60)).padStart(2, '0')
  const ss = String(total % 60).padStart(2, '0')
  return `${mm}:${ss}`
}
