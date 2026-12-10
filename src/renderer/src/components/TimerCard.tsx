import { SESSIONS_PER_CYCLE, type TimerCommand, type TimerSnapshot } from '../../../shared/types'
import { MODE_ORDER, MODES } from '../modes'
import { Ring } from './Ring'

interface Props {
  snapshot: TimerSnapshot
  send: (command: TimerCommand) => void
}

function statusText(s: TimerSnapshot): string {
  if (s.status === 'running') return 'In progress'
  if (s.status === 'paused') return 'Paused'
  if (s.status === 'done') return 'Done'
  return 'Ready'
}

function toggleLabel(s: TimerSnapshot): string {
  if (s.status === 'running') return 'Pause'
  if (s.status === 'paused') return 'Resume'
  if (s.status === 'done') {
    if (s.mode !== 'focus') return 'Start focus'
    return s.cycle >= SESSIONS_PER_CYCLE ? 'Long break' : 'Start break'
  }
  return 'Start'
}

function caption(s: TimerSnapshot): string {
  if (s.mode === 'long') return 'Long break'
  if (s.mode === 'short') return s.cycle > 0 ? `Break after session ${s.cycle}` : 'Short break'
  if (s.status === 'done') return `Session ${s.cycle} of ${SESSIONS_PER_CYCLE} done`
  return `Session ${Math.min(s.cycle + 1, SESSIONS_PER_CYCLE)} of ${SESSIONS_PER_CYCLE}`
}

export function TimerCard({ snapshot: s, send }: Props): React.JSX.Element {
  const mode = MODES[s.mode]
  const running = s.status === 'running'
  const progress = s.status === 'done' ? 1 : 1 - s.remainingMs / s.totalMs

  return (
    <section className="timer-card" style={{ background: mode.bg }}>
      <div className="tabs" role="tablist" aria-label="Timer mode">
        {MODE_ORDER.map((m) => (
          <button
            key={m}
            role="tab"
            aria-selected={m === s.mode}
            className={`tab btn-press${m === s.mode ? ' tab--active' : ''}`}
            onClick={() => send({ type: 'setMode', mode: m })}
          >
            {MODES[m].label}
          </button>
        ))}
      </div>

      <Ring
        progress={progress}
        color={mode.arc}
        remainingMs={s.remainingMs}
        status={statusText(s)}
        caption={caption(s)}
        running={running}
      />

      <div className="controls">
        <button
          className="icon-btn btn-press"
          aria-label="Reset"
          onClick={() => send({ type: 'reset' })}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M3 12a9 9 0 1 0 3-6.7" />
            <path d="M3 4v5h5" />
          </svg>
        </button>
        <button className="main-btn btn-press" onClick={() => send({ type: 'toggle' })}>
          {running ? (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <rect x="6" y="5" width="4" height="14" rx="1" />
              <rect x="14" y="5" width="4" height="14" rx="1" />
            </svg>
          ) : (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M7 4.5v15l12-7.5z" />
            </svg>
          )}
          {toggleLabel(s)}
        </button>
        <button
          className="icon-btn btn-press"
          aria-label="Skip to next"
          onClick={() => send({ type: 'skip' })}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M5 5l10 7-10 7z" />
            <path d="M19 5v14" />
          </svg>
        </button>
      </div>
    </section>
  )
}
