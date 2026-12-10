function App(): React.JSX.Element {
  return (
    <div className="app">
      <header className="titlebar">Pomodoro</header>
      <main className="stage">
        <section className="card hello">
          <h1>Hi, I am Pom!</h1>
          <p>The timer is coming in the next step.</p>
          <button className="btn" type="button">
            Start
          </button>
        </section>
      </main>
    </div>
  )
}

export default App
