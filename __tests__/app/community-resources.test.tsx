import { fireEvent, render, screen } from '@testing-library/react'
import CommunityResourcesPage, { metadata } from '@/app/community-resources/page'

describe('Community Resources page', () => {
  afterEach(() => {
    window.history.replaceState(null, '', '/community-resources/')
  })

  it('exports page metadata for /community-resources', () => {
    expect(metadata.title).toContain('Community Resources')
    expect(metadata.alternates?.canonical).toContain('/community-resources')
  })

  it('shows city-name buttons with county and count below', () => {
    render(<CommunityResourcesPage />)
    expect(
      screen.getByRole('button', { name: /Greensboro Guilford County · 13/ })
    ).toBeInTheDocument()
    expect(screen.getAllByText(/Guilford County ·/).length).toBeGreaterThan(0)
    expect(
      screen.getByRole('button', { name: /Winston-Salem Forsyth County · 8/ })
    ).toBeInTheDocument()
    expect(screen.getByText('Forsyth County · 8')).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: /High Point Guilford & nearby · 7/ })
    ).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: /Stokesdale Guilford County · 3/ })
    ).toBeInTheDocument()
  })

  it('shows Greensboro listings with county and Verified on date, plus crisis bar', () => {
    render(<CommunityResourcesPage />)
    fireEvent.click(screen.getByRole('button', { name: /Greensboro Guilford County/ }))
    fireEvent.click(screen.getByRole('button', { name: /Show all/ }))
    expect(screen.getByText('Weaver House')).toBeInTheDocument()
    expect(screen.getAllByText(/Greensboro · Guilford County/).length).toBeGreaterThan(0)
    expect(screen.getAllByText('Verified on: December 18, 2026').length).toBeGreaterThan(0)
    expect(screen.getAllByRole('link', { name: /Call 911/ }).length).toBeGreaterThan(0)
    expect(screen.getAllByRole('link', { name: /NC 211 \(dial 2-1-1\)/ }).length).toBeGreaterThan(0)
  })

  it('shows the crisis card on separate scannable lines', () => {
    const { container } = render(<CommunityResourcesPage />)
    const crisis = container.querySelector('section[aria-label="Need help right now"]')
    expect(crisis).not.toBeNull()
    const lines = Array.from(crisis?.querySelectorAll('p') ?? []).map((el) =>
      el.textContent?.replace(/\s+/g, ' ').trim()
    )
    expect(lines).toEqual([
      'Need help right now?',
      'Emergency: Call 911',
      'Emotional crisis: Call or text 988',
      'Local help, including utilities: NC 211 (dial 2-1-1) or 1-888-892-1162',
    ])
    // CrisisBar renders at the top and bottom of the page, so each link appears twice.
    expect(screen.getAllByRole('link', { name: 'Call 911' })).toHaveLength(2)
    expect(screen.getAllByRole('link', { name: 'Call 911' })[0]).toHaveAttribute('href', 'tel:911')
    expect(screen.getAllByRole('link', { name: 'Call or text 988' })[0]).toHaveAttribute(
      'href',
      'tel:988'
    )
    expect(screen.getAllByRole('link', { name: '1-888-892-1162' })[0]).toHaveAttribute(
      'href',
      'tel:+18888921162'
    )
  })

  it('filters by help type within a city', () => {
    render(<CommunityResourcesPage />)
    fireEvent.click(screen.getByRole('button', { name: /Greensboro Guilford County/ }))
    fireEvent.click(screen.getByRole('button', { name: 'Food' }))
    expect(screen.getByText('Guilford County WIC')).toBeInTheDocument()
    expect(screen.getByText('Greensboro Urban Ministry Emergency Assistance')).toBeInTheDocument()
    expect(screen.queryByText('Weaver House')).not.toBeInTheDocument()
  })

  it('shows approved Winston-Salem, High Point, and Stokesdale listings', () => {
    render(<CommunityResourcesPage />)
    fireEvent.click(screen.getByRole('button', { name: /Winston-Salem Forsyth County/ }))
    expect(screen.getByText('Forsyth DSS')).toBeInTheDocument()
    expect(screen.getByText('Crisis Control')).toBeInTheDocument()
    expect(screen.getAllByText('Verified on: December 31, 2026').length).toBeGreaterThan(0)
    expect(screen.queryByText('Weaver House')).not.toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: /Show all/ }))
    expect(screen.getByText('NC 211')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: /High Point Guilford/ }))
    expect(screen.getByText('Open Door')).toBeInTheDocument()
    expect(screen.getByText('Guilford DSS — High Point')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: /Stokesdale Guilford County/ }))
    expect(screen.getByText('WIC — Greensboro')).toBeInTheDocument()
    expect(screen.getAllByText(/Guilford County \(Stokesdale\)/).length).toBeGreaterThan(0)
  })

  it('shows NC 211 empty state for an unfilled help type in a city', () => {
    const { container } = render(<CommunityResourcesPage />)
    fireEvent.click(screen.getByRole('button', { name: /Stokesdale Guilford County/ }))
    fireEvent.click(screen.getByRole('button', { name: 'Seniors' }))
    expect(screen.getByText('No verified listings here yet.')).toBeInTheDocument()
    expect(screen.getByText(/in Stokesdale yet/)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Call NC 211' })).toHaveAttribute('href', 'tel:211')
    // With a matching NC/Triad program below, the empty state says so plainly.
    fireEvent.click(screen.getByRole('button', { name: 'Jobs' }))
    expect(screen.getByText('No verified listings here yet.')).toBeInTheDocument()
    expect(container.textContent).toContain('A few NC programs, like 211, are listed below.')
    expect(container.textContent).not.toContain('Statewide help that serves your city')
  })

  it('shows first 5, Show all / Show less, and Bills guardrail only on Bills', () => {
    const { container } = render(<CommunityResourcesPage />)
    const cardCount = () => container.querySelectorAll('ul li').length
    expect(cardCount()).toBe(5)
    expect(screen.getByRole('button', { name: 'Shelter' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Jobs' })).toBeInTheDocument()
    expect(screen.queryByText(/shows local organizations that may help/)).not.toBeInTheDocument()
    const showAll = screen.getByRole('button', { name: /Show all \d+/ })
    expect(showAll).toHaveAttribute('aria-expanded', 'false')
    const total = Number(showAll.textContent?.replace(/\D/g, ''))
    fireEvent.click(showAll)
    expect(cardCount()).toBe(total)
    expect(screen.getByRole('button', { name: 'Show less' })).toHaveAttribute(
      'aria-expanded',
      'true'
    )
    fireEvent.click(screen.getByRole('button', { name: 'Show less' }))
    expect(cardCount()).toBe(5)
    fireEvent.click(screen.getByRole('button', { name: /Show all/ }))
    fireEvent.click(screen.getByRole('button', { name: /Greensboro Guilford County/ }))
    expect(cardCount()).toBe(5)
    fireEvent.click(screen.getByRole('button', { name: 'Bills' }))
    expect(screen.getByText(/shows local organizations that may help/)).toBeInTheDocument()
    expect(screen.getAllByText(/does not pay bills/).length).toBeGreaterThan(0)
  })

  it('shows listing phone as a Call button with the number, website underlined, no email', () => {
    const { container } = render(<CommunityResourcesPage />)
    fireEvent.click(screen.getByRole('button', { name: /Winston-Salem Forsyth County/ }))
    const call = screen.getByRole('link', { name: 'Call 336-703-3800' })
    expect(call).toHaveAttribute('href', 'tel:+13367033800')
    expect(call).toHaveClass('anb-call-btn')
    // Website links stay plain underlined links, not buttons.
    fireEvent.click(screen.getByRole('button', { name: /Greensboro Guilford County/ }))
    const site = screen.getAllByRole('link', { name: 'guilfordcountync.gov' })[0]
    expect(site).toHaveStyle({ textDecoration: 'underline' })
    // No per-listing email links.
    expect(container.querySelectorAll('a[href^="mailto:"]').length).toBe(0)
  })

  it('labels Greensboro WIC as Call and explains NC programs plainly', () => {
    const { container } = render(<CommunityResourcesPage />)
    expect(container.textContent).toContain('A few NC programs, like 211, show under every city.')
    expect(container.textContent).not.toContain('Statewide help is included')
    fireEvent.click(screen.getByRole('button', { name: /Greensboro Guilford County/ }))
    fireEvent.click(screen.getByRole('button', { name: 'Food' }))
    const call = screen.getByRole('link', { name: 'Call 336-641-3214' })
    expect(call).toHaveAttribute('href', 'tel:+13366413214')
    expect(call).toHaveClass('anb-call-btn')
    expect(screen.queryByRole('link', { name: /Greensboro: 336/ })).not.toBeInTheDocument()
  })

  it('makes no utility or guaranteed-aid promise', () => {
    render(<CommunityResourcesPage />)
    expect(screen.getByText(/does not offer utility or bill-payment help/)).toBeInTheDocument()
    expect(screen.getByText(/cannot guarantee aid from any listing/)).toBeInTheDocument()
    expect(screen.getAllByText(/reply within 2 business days/).length).toBeGreaterThan(0)
  })
  it.each([
    ['greensboro', /Greensboro Guilford County/],
    ['winston-salem', /Winston-Salem Forsyth County/],
    ['high-point', /High Point Guilford & nearby/],
    ['stokesdale', /Stokesdale Guilford County/],
  ])('pre-selects the city from ?city=%s (Help & Hope city links)', (slug, buttonName) => {
    window.history.replaceState(null, '', `/community-resources/?city=${slug}`)
    render(<CommunityResourcesPage />)
    expect(screen.getByRole('button', { name: buttonName })).toHaveAttribute('aria-pressed', 'true')
  })

  it('falls back to All Triad for a missing or invalid ?city= value', () => {
    window.history.replaceState(null, '', '/community-resources/?city=nowhere')
    render(<CommunityResourcesPage />)
    expect(screen.getByRole('button', { name: /All Triad/ })).toHaveAttribute(
      'aria-pressed',
      'true'
    )
  })
})
