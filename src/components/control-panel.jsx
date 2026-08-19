import WindSpeedSlider from './wind-speed-slider.jsx'
import DyeColourWheel from './dye-colour-wheel.jsx'

export default function ControlPanel({
  windSpeed,
  onWindSpeedChange,
  hue,
  onDyeColorChange,
  minWindSpeed = 0,
  maxWindSpeed = 100,
}) {
  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-6 rounded-2xl bg-neutral-900/90 backdrop-blur px-6 py-4 shadow-xl">
      <WindSpeedSlider
        value={windSpeed}
        onWindSpeedChange={onWindSpeedChange}
        min={minWindSpeed}
        max={maxWindSpeed}
      />
      <DyeColourWheel hue={hue} onDyeColorChange={onDyeColorChange} />
    </div>
  )
}
