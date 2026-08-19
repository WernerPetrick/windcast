import { useRef, useState } from 'react'
import { angleFromPoint, clampHue, pointOnRing, hueToCssColor } from '../lib/hue-geometry.js'

const STROKE_WIDTH = 12

function hueFromPointerEvent(event, svgElement, size) {
  const rect = svgElement.getBoundingClientRect()
  const centerX = rect.left + size / 2
  const centerY = rect.top + size / 2
  const angle = angleFromPoint({
    x: event.clientX,
    y: event.clientY,
    centerX,
    centerY,
  })
  return clampHue(angle)
}

export default function DyeColourWheel({ hue, onDyeColorChange, size = 96 }) {
  const svgRef = useRef(null)
  const [isDragging, setIsDragging] = useState(false)

  const center = size / 2
  const radius = center - STROKE_WIDTH / 2
  const marker = pointOnRing({ hue, radius, centerX: center, centerY: center })

  function emitHue(event) {
    onDyeColorChange(hueFromPointerEvent(event, svgRef.current, size))
  }

  function handlePointerDown(event) {
    event.target.setPointerCapture?.(event.pointerId)
    setIsDragging(true)
    emitHue(event)
  }

  function handlePointerMove(event) {
    if (!isDragging) return
    emitHue(event)
  }

  function handlePointerUp(event) {
    event.target.releasePointerCapture?.(event.pointerId)
    setIsDragging(false)
  }

  const maskId = 'dye-colour-wheel-ring-mask'

  return (
    <svg
      ref={svgRef}
      data-testid="dye-colour-wheel"
      role="img"
      aria-label="Dye colour picker"
      width={size}
      height={size}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      className="touch-none cursor-pointer"
    >
      <defs>
        <mask id={maskId}>
          <circle cx={center} cy={center} r={center} fill="white" />
          <circle cx={center} cy={center} r={center - STROKE_WIDTH} fill="black" />
        </mask>
      </defs>
      <foreignObject x={0} y={0} width={size} height={size} mask={`url(#${maskId})`}>
        <div
          style={{
            width: size,
            height: size,
            borderRadius: '9999px',
            background:
              'conic-gradient(red, yellow, lime, cyan, blue, magenta, red)',
          }}
        />
      </foreignObject>
      <circle cx={center} cy={center} r={center - STROKE_WIDTH} fill="#111114" />
      <circle
        data-testid="dye-colour-wheel-marker"
        cx={marker.x}
        cy={marker.y}
        r={4}
        fill={hueToCssColor(hue)}
        stroke="white"
        strokeWidth={2}
      />
    </svg>
  )
}
