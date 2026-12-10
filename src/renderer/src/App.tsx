import { useEffect, useState } from 'react'
import type { View } from '../../shared/types'
import { Popover } from './components/Popover'
import { SessionOver } from './components/SessionOver'
import { SettingsScreen } from './components/SettingsScreen'
import { SidePanel } from './components/SidePanel'
import { TimerCard } from './components/TimerCard'
import { useSettings, useTimer } from './hooks/useTimer'
import { playChime } from './audio'

function MainApp(): React.JSX.Element {
  const snapshot = useTimer()
  const settings = useSettings()
  const [view, setView] = useState<View>('timer')

  // The tray menu can open Settings directly.
  useEffect(() => window.api.onNavigate(setView), [])

  // The sound plays here because this window stays alive even when hidden.
  useEffect(
    () =>
      window.api.onCompleted(() => {
        if (settings.sound) playChime()
      }),
    [settings.sound]
  )

  const send = (command: Parameters<typeof window.api.send>[0]): void =>
    void window.api.send(command)
  const done = snapshot?.status === 'done'

  return (
    <div className="app">
      <div className="blob blob--sky drift" />
      <div className="blob blob--pink drift" />
      <div className="blob blob--mint drift" />

      <header className="titlebar">
        <span>{view === 'settings' ? 'Settings' : 'Pomodoro'}</span>
        <div className="titlebar__right">
          {view === 'settings' ? (
            <button className="title-btn" onClick={() => setView('timer')}>
              Back to timer
            </button>
          ) : (
            <button
              className="title-btn title-btn--icon"
              aria-label="Settings"
              onClick={() => setView('settings')}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="3" />
                <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z" />
              </svg>
            </button>
          )}
        </div>
      </header>

      <main className="content">
        {view === 'settings' ? (
          <SettingsScreen
            key={JSON.stringify(settings)}
            settings={settings}
            onSave={(next) => {
              void window.api.saveSettings(next).then(() => setView('timer'))
            }}
          />
        ) : (
          snapshot &&
          (done ? (
            <SessionOver snapshot={snapshot} settings={settings} send={send} />
          ) : (
            <div className="layout">
              <TimerCard snapshot={snapshot} send={send} />
              <SidePanel snapshot={snapshot} />
            </div>
          ))
        )}
      </main>
    </div>
  )
}

function App(): React.JSX.Element {
  const isPopover = window.location.hash === '#popover'
  useEffect(() => {
    document.documentElement.dataset.view = isPopover ? 'popover' : 'main'
  }, [isPopover])
  return isPopover ? <Popover /> : <MainApp />
}

export default App
