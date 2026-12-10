import { useState } from 'react'
import type { TimerSnapshot } from '../../../shared/types'
import { useToday } from '../hooks/useTimer'
import { pomFor } from '../modes'
import { Pom } from './Pom'

export function SidePanel({ snapshot }: { snapshot: TimerSnapshot }): React.JSX.Element {
  const today = useToday()
  const [task, setTask] = useState(() => localStorage.getItem('task') ?? '')
  const pom = pomFor(snapshot)

  return (
    <div className="side">
      <div className="pom-row">
        <Pom pose={pom.pose} mood={pom.mood} size={104} />
        <div className="bubble">{pom.bubble}</div>
      </div>

      <section className="card panel">
        <label className="panel__title" htmlFor="task">
          Working on
        </label>
        <input
          id="task"
          className="field"
          placeholder="What are you focusing on?"
          value={task}
          onChange={(e) => {
            setTask(e.target.value)
            localStorage.setItem('task', e.target.value)
          }}
        />
      </section>

      <section className="card panel panel--lilac">
        <div className="panel__title">Today</div>
        <div className="stats">
          <div className="stat">
            <div className="stat__num">{today.sessions}</div>
            <div className="stat__label">Sessions</div>
          </div>
          <div className="stat">
            <div className="stat__num">{today.minutes}</div>
            <div className="stat__label">Focus minutes</div>
          </div>
        </div>
      </section>

      <section className="card panel">
        <div className="panel__row">
          <div className="panel__title">Cycle</div>
          <div className="panel__note">
            {snapshot.cycle} of {snapshot.sessionsPerCycle} done
          </div>
        </div>
        <div className="pips" aria-hidden="true">
          {Array.from({ length: snapshot.sessionsPerCycle }, (_, i) => (
            <div key={i} className={`pip${i < snapshot.cycle ? ' pip--done' : ''}`} />
          ))}
        </div>
        <div className="panel__note">
          Long break after focus session {snapshot.sessionsPerCycle}.
        </div>
      </section>
    </div>
  )
}
