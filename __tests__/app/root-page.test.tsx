import React from 'react'
import { render, screen } from '@testing-library/react'

import RootPage from '../../src/app/page'

// This suite used to mock `src/app/home-page` and assert a `data-testid` the
// mock itself supplied — so it verified the mock, not the route, and it broke
// the moment a fork replaced the home page with its own content instead of
// delegating. Asserting the route's actual contract holds either way.
describe('Root page (app/page.tsx)', () => {
  it('should render without crashing', () => {
    const { container } = render(<RootPage />)
    expect(container).toBeTruthy()
  })

  it('matches homepage Kids wording to the Kids Faith book, not coloring only', () => {
    const { container } = render(<RootPage />)
    expect(screen.getByText('Kids Faith book')).toBeInTheDocument()
    expect(screen.getByText(/free 2-page book for your kids/i)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /get this week's book/i })).toHaveAttribute(
      'href',
      '/kids-faith/'
    )
    expect(screen.getByText(/free 2-page Kids Faith book/i)).toBeInTheDocument()
    expect(container.textContent).not.toContain("A free coloring page from this week's verse")
    expect(container.textContent).not.toContain(
      "This week's free coloring page, plus every past page"
    )
  })

  it('should own the main landmark targeted by the skip link', () => {
    render(<RootPage />)
    const mains = screen.getAllByRole('main')

    expect(mains).toHaveLength(1)
    expect(mains[0]).toHaveAttribute('id', 'main-content')
  })

  it('should render a single top-level heading', () => {
    render(<RootPage />)
    const h1s = screen.getAllByRole('heading', { level: 1 })

    expect(h1s).toHaveLength(1)
    expect(h1s[0].textContent?.trim().length).toBeGreaterThan(0)
  })
})
