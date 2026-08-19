import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import DyeColourWheel from '../../src/components/dye-colour-wheel.jsx'
import { pointOnRing } from '../../src/lib/hue-geometry.js'

describe('DyeColourWheel', () => {
  it('positions the marker according to the hue prop', () => {
    render(
      <DyeColourWheel hue={90} onDyeColorChange={() => {}} size={100} />,
    )
    const marker = screen.getByTestId('dye-colour-wheel-marker')
    const radius = 50 - 6
    const expected = pointOnRing({ hue: 90, radius, centerX: 50, centerY: 50 })
    expect(Number(marker.getAttribute('cx'))).toBeCloseTo(expected.x)
    expect(Number(marker.getAttribute('cy'))).toBeCloseTo(expected.y)
  })

  it('calls onDyeColorChange with a number on pointer down', () => {
    const onDyeColorChange = vi.fn()
    render(
      <DyeColourWheel hue={0} onDyeColorChange={onDyeColorChange} size={100} />,
    )
    const svg = screen.getByTestId('dye-colour-wheel')
    fireEvent.pointerDown(svg, { clientX: 60, clientY: 40 })
    expect(onDyeColorChange).toHaveBeenCalledTimes(1)
    expect(typeof onDyeColorChange.mock.calls[0][0]).toBe('number')
  })

  it('moves the marker when the hue prop changes, without owning hue state', () => {
    const { rerender } = render(
      <DyeColourWheel hue={0} onDyeColorChange={() => {}} size={100} />,
    )
    const marker = screen.getByTestId('dye-colour-wheel-marker')
    const initialCx = marker.getAttribute('cx')

    rerender(<DyeColourWheel hue={180} onDyeColorChange={() => {}} size={100} />)
    expect(marker.getAttribute('cx')).not.toBe(initialCx)
  })
})
