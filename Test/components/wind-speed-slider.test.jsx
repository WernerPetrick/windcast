import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import WindSpeedSlider from '../../src/components/wind-speed-slider.jsx'

describe('WindSpeedSlider', () => {
  it('shows the current value with its unit', () => {
    render(<WindSpeedSlider value={40} onWindSpeedChange={() => {}} />)
    expect(screen.getByText('40 km/h')).toBeInTheDocument()
  })

  it('renders the slider input with the given value', () => {
    render(<WindSpeedSlider value={40} onWindSpeedChange={() => {}} />)
    expect(screen.getByRole('slider')).toHaveValue('40')
  })

  it('calls onWindSpeedChange with a number when the input changes', () => {
    const onWindSpeedChange = vi.fn()
    render(<WindSpeedSlider value={0} onWindSpeedChange={onWindSpeedChange} />)
    fireEvent.change(screen.getByRole('slider'), { target: { value: '75' } })
    expect(onWindSpeedChange).toHaveBeenCalledWith(75)
  })

  it('renders a tick label for each value in the default set', () => {
    render(<WindSpeedSlider value={0} onWindSpeedChange={() => {}} />)
    ;[0, 25, 50, 75, 100].forEach((tick) => {
      expect(screen.getByText(String(tick))).toBeInTheDocument()
    })
  })

  it('renders custom ticks when provided', () => {
    render(
      <WindSpeedSlider
        value={0}
        onWindSpeedChange={() => {}}
        ticks={[0, 50, 100]}
      />,
    )
    expect(screen.queryByText('25')).not.toBeInTheDocument()
    expect(screen.getByText('50')).toBeInTheDocument()
  })
})
