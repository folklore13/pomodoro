import type { Settings, TimerCommand, TimerSnapshot } from '../../../shared/types'
import { Pom } from './Pom'

interface Props {
  snapshot: TimerSnapshot
  settings: Settings
  send: (command: TimerCommand) => void
}

const R = 62
const CIRC = 2 * Math.PI * R

/** Shown when a session ends: a finished ring, Pom celebrating, and what to do next. */
export function SessionOver({ snapshot: s, settings, send }: Props): React.JSX.Element {
  const afterFocus = s.mode === 'focus'
  const longNext = s.cycle >= s.sessionsPerCycle
  const breakMin = longNext ? settings.longMin : settings.shortMin
  const left = s.sessionsPerCycle - s.cycle

  const title = afterFocus
    ? longNext
      ? 'Nice work.\nBig break time.'
      : 'Nice work.\nTake five.'
    : 'Break is over.\nReady?'
  const sub = afterFocus
    ? longNext
      ? `All ${s.sessionsPerCycle} sessions done. You earned a long break.`
      : `Session ${s.cycle} of ${s.sessionsPerCycle} done. ${left} more until your long break.`
    : `Your next focus session is number ${Math.min(s.cycle + 1, s.sessionsPerCycle)} of ${s.sessionsPerCycle}.`

  return (
    <section className="over">
      <div className="over__card">
        <div className="over__ring">
          <svg
            width="160"
            height="160"
            viewBox="0 0 160 160"
            role="img"
            aria-label="Session complete"
          >
            <circle cx="83" cy="83" r={R} fill="#1B1A2E" stroke="#1B1A2E" strokeWidth="20" />
            <circle cx="80" cy="80" r={R} fill="#FFFFFF" stroke="#1B1A2E" strokeWidth="20" />
            <circle cx="80" cy="80" r={R} fill="none" stroke="#F4F6FB" strokeWidth="17" />
            <g transform="rotate(-90 80 80)">
              <circle
                className="sweep"
                cx="80"
                cy="80"
                r={R}
                fill="none"
                stroke="#1B1A2E"
                strokeWidth="20"
                strokeLinecap="round"
                strokeDasharray={CIRC}
              />
              <circle
                className="sweep"
                cx="80"
                cy="80"
                r={R}
                fill="none"
                stroke="var(--coral-deep)"
                strokeWidth="17"
                strokeLinecap="round"
                strokeDasharray={CIRC}
              />
            </g>
            <path
              className="check"
              pathLength="1"
              d="M56 82 L74 100 L106 62"
              fill="none"
              stroke="#1B1A2E"
              strokeWidth="9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <div className="over__pom">
            <Pom
              pose={afterFocus ? 'cheer' : 'wave'}
              mood={afterFocus ? 'joy' : 'smile'}
              size={124}
            />
          </div>
        </div>
        <h1 className="over__title">{title}</h1>
        <p className="over__sub">{sub}</p>
        <div className="pips over__pips" aria-hidden="true">
          {Array.from({ length: s.sessionsPerCycle }, (_, i) => (
            <div key={i} className={`pip${i < s.cycle ? ' pip--coral' : ''}`} />
          ))}
        </div>
        <div className="over__actions">
          <button className="main-btn btn-press" onClick={() => send({ type: 'toggle' })}>
            {afterFocus ? `Start ${breakMin} min break` : 'Start focus'}
          </button>
          <button
            className="main-btn main-btn--white btn-press"
            onClick={() => send({ type: afterFocus ? 'skipBreak' : 'skip' })}
          >
            {afterFocus ? 'Skip break' : 'Not yet'}
          </button>
        </div>
      </div>
    </section>
  )
}
