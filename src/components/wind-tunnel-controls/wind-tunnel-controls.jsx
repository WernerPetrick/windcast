import WindSpeedSlider from './wind-speed-slider'
import DyeColorPicker from './dye-color-picker'
import OrientationControl from './orientation-control'

function WindTunnelControls({
  speed,
  onSpeedChange,
  color,
  onColorChange,
  angle,
  onAngleChange,
}) {
  return (
    <div className="flex w-full max-w-sm flex-col gap-5 rounded-xl border border-slate-700 bg-slate-900/80 p-4">
      <WindSpeedSlider speed={speed} onSpeedChange={onSpeedChange} />
      <DyeColorPicker color={color} onColorChange={onColorChange} />
      <OrientationControl angle={angle} onAngleChange={onAngleChange} />
    </div>
  )
}

export default WindTunnelControls
