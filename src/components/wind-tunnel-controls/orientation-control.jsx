function OrientationControl({ angle, onAngleChange, min = -90, max = 90 }) {
  const handleChange = (event) => onAngleChange(Number(event.target.value))

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between text-sm text-slate-300">
        <label htmlFor="orientation">Orientation</label>
        <span className="font-mono text-slate-100">{angle}°</span>
      </div>
      <div className="flex items-center gap-3">
        <svg
          viewBox="0 0 24 24"
          className="h-6 w-6 shrink-0 text-cyan-400 transition-transform"
          style={{ transform: `rotate(${angle}deg)` }}
        >
          <path fill="currentColor" d="M12 2 L18 14 L12 11 L6 14 Z" />
        </svg>
        <input
          id="orientation"
          type="range"
          min={min}
          max={max}
          value={angle}
          onChange={handleChange}
          className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-slate-700 accent-cyan-400"
        />
      </div>
    </div>
  )
}

export default OrientationControl
