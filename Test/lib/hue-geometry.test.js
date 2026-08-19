import { describe, it, expect } from 'vitest'
import {
  clampHue,
  angleFromPoint,
  hueFromAngle,
  pointOnRing,
  hueToCssColor,
} from '../../src/lib/hue-geometry.js'

describe('clampHue', () => {
  it('leaves an in-range hue unchanged', () => {
    expect(clampHue(50)).toBe(50)
  })

  it('wraps a negative hue into range', () => {
    expect(clampHue(-10)).toBe(350)
  })

  it('wraps a hue past 360 into range', () => {
    expect(clampHue(370)).toBe(10)
  })

  it('falls back to 0 for NaN', () => {
    expect(clampHue(NaN)).toBe(0)
  })
})

describe('angleFromPoint', () => {
  const centerX = 0
  const centerY = 0

  it('returns 0 degrees for a point straight up', () => {
    expect(angleFromPoint({ x: 0, y: -10, centerX, centerY })).toBe(0)
  })

  it('returns 90 degrees for a point to the right', () => {
    expect(angleFromPoint({ x: 10, y: 0, centerX, centerY })).toBe(90)
  })

  it('returns 180 degrees for a point straight down', () => {
    expect(angleFromPoint({ x: 0, y: 10, centerX, centerY })).toBe(180)
  })

  it('returns 270 degrees for a point to the left', () => {
    expect(angleFromPoint({ x: -10, y: 0, centerX, centerY })).toBe(270)
  })

  it('returns 0 for a point exactly on the center', () => {
    expect(angleFromPoint({ x: 0, y: 0, centerX, centerY })).toBe(0)
  })
})

describe('hueFromAngle', () => {
  it('maps 0 degrees to hue 0', () => {
    expect(hueFromAngle(0)).toBe(0)
  })

  it('maps 359 degrees to hue 359', () => {
    expect(hueFromAngle(359)).toBe(359)
  })

  it('wraps 360 degrees to hue 0', () => {
    expect(hueFromAngle(360)).toBe(0)
  })
})

describe('pointOnRing', () => {
  const centerX = 100
  const centerY = 100
  const radius = 50

  it('places hue 0 straight up from center', () => {
    const { x, y } = pointOnRing({ hue: 0, radius, centerX, centerY })
    expect(x).toBeCloseTo(100)
    expect(y).toBeCloseTo(50)
  })

  it('places hue 90 to the right of center', () => {
    const { x, y } = pointOnRing({ hue: 90, radius, centerX, centerY })
    expect(x).toBeCloseTo(150)
    expect(y).toBeCloseTo(100)
  })

  it('places hue 180 straight down from center', () => {
    const { x, y } = pointOnRing({ hue: 180, radius, centerX, centerY })
    expect(x).toBeCloseTo(100)
    expect(y).toBeCloseTo(150)
  })

  it('places hue 270 to the left of center', () => {
    const { x, y } = pointOnRing({ hue: 270, radius, centerX, centerY })
    expect(x).toBeCloseTo(50)
    expect(y).toBeCloseTo(100)
  })
})

describe('hueToCssColor', () => {
  it('returns a well-formed hsl string for hue 0', () => {
    expect(hueToCssColor(0)).toBe('hsl(0, 100%, 50%)')
  })

  it('returns a well-formed hsl string for hue 359', () => {
    expect(hueToCssColor(359)).toBe('hsl(359, 100%, 50%)')
  })
})
