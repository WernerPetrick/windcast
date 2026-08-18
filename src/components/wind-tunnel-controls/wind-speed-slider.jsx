function WindSpeedSlider({ speed, onSpeedChange, min = 0, max = 100 }) {
  const handleChange = (event) => onSpeedChange(Number(event.target.value))

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between text-sm text-slate-300">
        <label htmlFor="wind-speed">Wind Speed</label>
        <span className="font-mono text-slate-100">{speed} m/s</span>
      </div>
      <input
        id="wind-speed"
        type="range"
        min={min}
        max={max}
        value={speed}
        onChange={handleChange}
        className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-slate-700 accent-cyan-400"
      />
    </div>
  )
}

export default WindSpeedSlider
