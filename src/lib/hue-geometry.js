export function clampHue(value) {
  if (Number.isNaN(value)) return 0
  return ((value % 360) + 360) % 360
}

export function angleFromPoint({ x, y, centerX, centerY }) {
  const dx = x - centerX
  const dy = y - centerY
  if (dx === 0 && dy === 0) return 0
  const radians = Math.atan2(dx, -dy)
  const degrees = (radians * 180) / Math.PI
  return clampHue(degrees)
}

export function hueFromAngle(angle) {
  return clampHue(angle)
}

export function pointOnRing({ hue, radius, centerX, centerY }) {
  const radians = (hue * Math.PI) / 180
  return {
    x: centerX + radius * Math.sin(radians),
    y: centerY - radius * Math.cos(radians),
  }
}

export function hueToCssColor(hue) {
  return `hsl(${clampHue(hue)}, 100%, 50%)`
}
