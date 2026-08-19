const DEFAULT_TICKS = [0, 25, 50, 75, 100]

function tickPosition(tick, min, max) {
  return `${((tick - min) / (max - min)) * 100}%`
}

export default function WindSpeedSlider({
  value,
  onWindSpeedChange,
  min = 0,
  max = 100,
  ticks = DEFAULT_TICKS,
  unit = 'km/h',
}) {
  function handleChange(event) {
    onWindSpeedChange(Number(event.target.value))
  }

  const fillPercent = ((value - min) / (max - min)) * 100

  return (
    <div className="flex flex-col gap-2 text-neutral-300">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold tracking-wide uppercase text-neutral-400">
          Wind Speed
        </span>
        <span className="text-lg font-semibold tabular-nums text-blue-400">
          {value} {unit}
        </span>
      </div>

      <div className="relative h-6 flex items-center">
        <div className="absolute inset-x-0 h-1 rounded-full bg-neutral-700" />
        <div
          className="absolute h-1 rounded-full bg-blue-500"
          style={{ width: `${fillPercent}%` }}
        />
        <input
          type="range"
          min={min}
          max={max}
          value={value}
          onChange={handleChange}
          className="relative w-full appearance-none bg-transparent [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-blue-400"
        />
      </div>

      <div className="relative h-4 text-xs text-neutral-500">
        {ticks.map((tick) => (
          <span
            key={tick}
            className="absolute -translate-x-1/2"
            style={{ left: tickPosition(tick, min, max) }}
          >
            {tick}
          </span>
        ))}
      </div>
    </div>
  )
}
