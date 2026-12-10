import { SidePanel } from './components/SidePanel'
import { TimerCard } from './components/TimerCard'
import { useTimer } from './hooks/useTimer'

function App(): React.JSX.Element {
  const snapshot = useTimer()

  return (
    <div className="app">
      <header className="titlebar">Pomodoro</header>
      <main className="layout">
        {snapshot && (
          <>
            <TimerCard snapshot={snapshot} send={(command) => void window.api.send(command)} />
            <SidePanel snapshot={snapshot} />
          </>
        )}
      </main>
    </div>
  )
}

export default App
