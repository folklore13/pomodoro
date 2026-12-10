import { useEffect, useState } from 'react'
import { useTimer } from '../hooks/useTimer'
import { MODES, skipLabel, toggleLabel } from '../modes'
import { Pom } from './Pom'
import { Ring } from './Ring'

/** The window that drops down from the menu bar icon. */
export function Popover(): React.JSX.Element | null {
  const s = useTimer()
  const [task, setTask] = useState('')

  // Pick up the latest task each time the popover is shown.
  useEffect(() => {
    const read = (): void => setTask(localStorage.getItem('task') ?? '')
    read()
    window.addEventListener('focus', read)
    return () => window.removeEventListener('focus', read)
  }, [])

  if (!s) return null
  const mode = MODES[s.mode]
  const running = s.status === 'running'
  const progress = s.status === 'done' ? 1 : 1 - s.remainingMs / s.totalMs

  return (
    <div className="pop">
      <div className="pop__peek">
        <Pom pose="peek" mood="smile" size={84} />
      </div>
      <div className="pop__card">
        <div className="pop__body">
          <div className="pop__top">
            <span className="pill" style={{ background: mode.bg }}>
              {mode.label}
            </span>
            <span className="pop__note">
              Session{' '}
              {Math.min(
                s.cycle + (s.mode === 'focus' && s.status !== 'done' ? 1 : 0),
                s.sessionsPerCycle
              )}{' '}
              of {s.sessionsPerCycle}
            </span>
          </div>
          <div className="pop__ring">
            <Ring
              progress={progress}
              color={mode.arc}
              remainingMs={s.remainingMs}
              running={running}
              size={200}
              compact
            />
          </div>
          <div className="pop__task">{task || 'No task set'}</div>
          <div className="pop__buttons">
            <button
              className="main-btn main-btn--sm main-btn--fill btn-press"
              onClick={() => void window.api.send({ type: 'toggle' })}
            >
              {toggleLabel(s)}
            </button>
            <button
              className="main-btn main-btn--white main-btn--sm main-btn--fill btn-press"
              onClick={() => void window.api.send({ type: 'skip' })}
            >
              {skipLabel(s)}
            </button>
          </div>
        </div>
        <div className="pop__menu">
          <button className="pop__item" onClick={() => window.api.openMain()}>
            <span>Open Pomodoro</span>
          </button>
          <button className="pop__item" onClick={() => window.api.openMain('settings')}>
            <span>Settings</span>
            <span className="pop__key">Cmd ,</span>
          </button>
          <button className="pop__item" onClick={() => window.api.quit()}>
            <span>Quit</span>
            <span className="pop__key">Cmd Q</span>
          </button>
        </div>
      </div>
    </div>
  )
}
