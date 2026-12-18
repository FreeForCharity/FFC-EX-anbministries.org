import React from 'react'
import { render, screen } from '@testing-library/react'
import HomePage from '../../src/app/home-page'

describe('HomePage (app/home-page)', () => {
  it('should render without crashing', () => {
    render(<HomePage />)
  })

  it('should render a small Meet our pastors link to Our Story', () => {
    render(<HomePage />)
    const link = screen.getByRole('link', { name: /meet our pastors/i })
    expect(link).toBeInTheDocument()
    expect(link).toHaveAttribute('href', '#/our-story')
    expect(screen.queryAllByTestId('team-member-card')).toHaveLength(0)
  })
})

