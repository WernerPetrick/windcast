import { useState } from 'react'
import ControlPanel from './components/control-panel.jsx'

function App() {
  const [windSpeed, setWindSpeed] = useState(0)
  const [hue, setHue] = useState(0)

  return (
    <div className="min-h-screen bg-neutral-950">
      <ControlPanel
        windSpeed={windSpeed}
        onWindSpeedChange={setWindSpeed}
        hue={hue}
        onDyeColorChange={setHue}
      />
    </div>
  )
}

export default App
