import { DYE_COLORS } from './dye-colors'

function DyeColorPicker({ color, onColorChange }) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-sm text-slate-300">Dye Colour</span>
      <div className="flex items-center gap-2">
        {DYE_COLORS.map((swatch) => (
          <button
            key={swatch.value}
            type="button"
            aria-label={swatch.name}
            aria-pressed={color === swatch.value}
            onClick={() => onColorChange(swatch.value)}
            style={{ backgroundColor: swatch.value }}
            className={`h-7 w-7 rounded-full ring-offset-2 ring-offset-slate-900 transition ${
              color === swatch.value ? 'ring-2 ring-white' : 'ring-1 ring-slate-600'
            }`}
          />
        ))}
        <input
          type="color"
          aria-label="Custom dye colour"
          value={color}
          onChange={(event) => onColorChange(event.target.value)}
          className="h-7 w-7 cursor-pointer rounded-full border border-slate-600 bg-transparent p-0"
        />
      </div>
    </div>
  )
}

export default DyeColorPicker
