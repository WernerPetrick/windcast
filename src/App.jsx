import { useState } from 'react'
import WindTunnelControls from './components/wind-tunnel-controls/wind-tunnel-controls'

function App() {
  const [speed, setSpeed] = useState(20)
  const [color, setColor] = useState('#22d3ee')
  const [angle, setAngle] = useState(0)

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 p-6">
      <WindTunnelControls
        speed={speed}
        onSpeedChange={setSpeed}
        color={color}
        onColorChange={setColor}
        angle={angle}
        onAngleChange={setAngle}
      />
    </div>
  )
}

export default App