import type { TimerCommand, TimerSnapshot } from '../../../shared/types'
import { MODE_ORDER, MODES, caption, skipLabel, statusText, toggleLabel } from '../modes'
import { Ring } from './Ring'

interface Props {
  snapshot: TimerSnapshot
  send: (command: TimerCommand) => void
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

      <div className="ring-stage">
        <svg
          className="deco deco--star floaty"
          width="46"
          height="46"
          viewBox="0 0 48 48"
          aria-hidden="true"
        >
          <path
            className="p-spin"
            d="M24 2 C26 14 34 22 46 24 C34 26 26 34 24 46 C22 34 14 26 2 24 C14 22 22 14 24 2Z"
            fill="#FFE38A"
            stroke="#1B1A2E"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
        <svg
          className="deco deco--squiggle"
          width="84"
          height="70"
          viewBox="0 0 84 70"
          fill="none"
          aria-hidden="true"
        >
          <path
            className="draw"
            pathLength="1"
            d="M4 50 C18 4 32 64 46 28 S70 6 80 30"
            stroke="#1B1A2E"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
        <div className="deco deco--dot-pink floaty" />
        <div className="deco deco--dot-white floaty" />
        <Ring
          progress={progress}
          color={mode.arc}
          remainingMs={s.remainingMs}
          status={statusText(s)}
          caption={caption(s)}
          running={running}
        />
      </div>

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
          aria-label={skipLabel(s)}
          title={skipLabel(s)}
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
