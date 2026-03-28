import './App.css'
import { GameCanvas } from './game/GameCanvas'

function App() {
  return (
    <main className="app-root">
      <header className="app-header">
        <h1>Jump King Prototype</h1>
        <p>Arrows/A/D move, Space/W/Up jump. Reach higher zones to snap backgrounds.</p>
      </header>
      <GameCanvas />
    </main>
  )
}

export default App
