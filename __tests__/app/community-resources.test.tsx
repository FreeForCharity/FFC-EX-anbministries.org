import { fireEvent, render, screen } from '@testing-library/react'
import CommunityResourcesPage, { metadata } from '@/app/community-resources/page'

describe('Community Resources page', () => {
  it('exports page metadata for /community-resources', () => {
    expect(metadata.title).toContain('Community Resources')
    expect(metadata.alternates?.canonical).toContain('/community-resources')
  })

  it('shows city buttons with surrounding area, county labels, and honest counts', () => {
    render(<CommunityResourcesPage />)
    expect(
      screen.getByRole('button', { name: /Greensboro & surrounding area \(13\)/ })
    ).toBeInTheDocument()
    expect(screen.getAllByText('Guilford County').length).toBeGreaterThan(0)
    expect(
      screen.getByRole('button', { name: /Winston-Salem & surrounding area \(8\)/ })
    ).toBeInTheDocument()
    expect(screen.getByText('Forsyth County')).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: /High Point & surrounding area \(7\)/ })
    ).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Stokesdale & nearby \(3\)/ })).toBeInTheDocument()
  })

  it('shows Greensboro listings with county and Verified on date, plus crisis bar', () => {
    render(<CommunityResourcesPage />)
    fireEvent.click(screen.getByRole('button', { name: /Greensboro & surrounding area/ }))
    expect(screen.getByText('Weaver House')).toBeInTheDocument()
    expect(screen.getAllByText(/Greensboro · Guilford County/).length).toBeGreaterThan(0)
    expect(screen.getAllByText('Verified on: December 18, 2026').length).toBeGreaterThan(0)
    expect(screen.getAllByRole('link', { name: /Call 911/ }).length).toBeGreaterThan(0)
    expect(screen.getAllByRole('link', { name: /NC 211 \(dial 2-1-1\)/ }).length).toBeGreaterThan(0)
  })

  it('filters by help type within a city', () => {
    render(<CommunityResourcesPage />)
    fireEvent.click(screen.getByRole('button', { name: /Greensboro & surrounding area/ }))
    fireEvent.click(screen.getByRole('button', { name: 'Food' }))
    expect(screen.getByText('Guilford County WIC')).toBeInTheDocument()
    expect(screen.getByText('Greensboro Urban Ministry Emergency Assistance')).toBeInTheDocument()
    expect(screen.queryByText('Weaver House')).not.toBeInTheDocument()
  })

  it('shows approved Winston-Salem, High Point, and Stokesdale listings', () => {
    render(<CommunityResourcesPage />)
    fireEvent.click(screen.getByRole('button', { name: /Winston-Salem & surrounding area/ }))
    expect(screen.getByText('Forsyth DSS')).toBeInTheDocument()
    expect(screen.getByText('Crisis Control')).toBeInTheDocument()
    expect(screen.getAllByText('Verified on: December 31, 2026').length).toBeGreaterThan(0)
    expect(screen.queryByText('Weaver House')).not.toBeInTheDocument()
    expect(screen.getByText('NC 211')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: /High Point & surrounding area/ }))
    expect(screen.getByText('Open Door')).toBeInTheDocument()
    expect(screen.getByText('Guilford DSS — High Point')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: /Stokesdale & nearby/ }))
    expect(screen.getByText('WIC — Greensboro')).toBeInTheDocument()
    expect(screen.getAllByText(/Guilford County \(Stokesdale\)/).length).toBeGreaterThan(0)
  })

  it('shows NC 211 empty state for an unfilled help type in a city', () => {
    render(<CommunityResourcesPage />)
    fireEvent.click(screen.getByRole('button', { name: /Stokesdale & nearby/ }))
    fireEvent.click(screen.getByRole('button', { name: 'Seniors & veterans' }))
    expect(screen.getByText('No verified listings here yet.')).toBeInTheDocument()
    expect(screen.getByText(/in Stokesdale yet/)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Call NC 211' })).toHaveAttribute('href', 'tel:211')
  })

  it('makes no utility or guaranteed-aid promise', () => {
    render(<CommunityResourcesPage />)
    expect(screen.getByText(/does not offer utility or bill-payment help/)).toBeInTheDocument()
    expect(screen.getByText(/cannot guarantee aid from any listing/)).toBeInTheDocument()
    expect(screen.getAllByText(/reply within 2 business days/).length).toBeGreaterThan(0)
  })
})
