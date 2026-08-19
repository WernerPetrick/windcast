import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import ControlPanel from '../../src/components/control-panel.jsx'

describe('ControlPanel', () => {
  it('renders the wind speed readout from props', () => {
    render(
      <ControlPanel
        windSpeed={65}
        onWindSpeedChange={() => {}}
        hue={0}
        onDyeColorChange={() => {}}
      />,
    )
    expect(screen.getByText('65 km/h')).toBeInTheDocument()
  })

  it('renders the dye colour wheel', () => {
    render(
      <ControlPanel
        windSpeed={0}
        onWindSpeedChange={() => {}}
        hue={0}
        onDyeColorChange={() => {}}
      />,
    )
    expect(screen.getByTestId('dye-colour-wheel')).toBeInTheDocument()
  })

  it('forwards wind speed changes from the slider', () => {
    const onWindSpeedChange = vi.fn()
    render(
      <ControlPanel
        windSpeed={0}
        onWindSpeedChange={onWindSpeedChange}
        hue={0}
        onDyeColorChange={() => {}}
      />,
    )
    fireEvent.change(screen.getByRole('slider'), { target: { value: '30' } })
    expect(onWindSpeedChange).toHaveBeenCalledWith(30)
  })

  it('forwards dye colour changes from the wheel', () => {
    const onDyeColorChange = vi.fn()
    render(
      <ControlPanel
        windSpeed={0}
        onWindSpeedChange={() => {}}
        hue={0}
        onDyeColorChange={onDyeColorChange}
      />,
    )
    fireEvent.pointerDown(screen.getByTestId('dye-colour-wheel'), {
      clientX: 10,
      clientY: 10,
    })
    expect(onDyeColorChange).toHaveBeenCalledTimes(1)
  })
})
