import { render, screen } from '@testing-library/react'
import Home from '../page'

describe('Home', () => {
  it('renders the homepage', () => {
    render(<Home />)
    const heading = screen.getByText('Rotella.com')
    expect(heading).toBeInTheDocument()
  })

  it('renders the subtitle', () => {
    render(<Home />)
    const subtitle = screen.getByText('Marketplace del Pattinaggio')
    expect(subtitle).toBeInTheDocument()
  })
})
