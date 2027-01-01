import { render, screen, within } from '@testing-library/react'
import VisitPage, { metadata } from '@/app/visit/page'

describe('Plan Your Visit page', () => {
  it('exports indexable page metadata for /visit', () => {
    expect(metadata.title).toContain('Plan Your Visit')
    expect(metadata.alternates?.canonical).toContain('/visit')
    expect(metadata.robots).not.toEqual({ index: false, follow: true })
  })

  it('renders the approved standard: breadcrumb, gradient hero, chips, first-screen buttons', () => {
    const { container } = render(<VisitPage />)
    expect(container.querySelector('main#main-content')).not.toBeNull()
    const crumb = screen.getByRole('navigation', { name: 'Breadcrumb' })
    expect(crumb).toHaveTextContent('Home > Plan Your Visit')
    expect(
      screen.getByRole('heading', { level: 1, name: "You're welcome here." })
    ).toBeInTheDocument()
    expect(screen.getByText('Sunday 10:45 a.m.')).toBeInTheDocument()
    expect(screen.getByText('Tuesday 11:00 a.m.')).toBeInTheDocument()
    expect(screen.getByText('Stokesdale, NC')).toBeInTheDocument()
    const directions = screen.getAllByRole('link', { name: /Get directions to 9259 US-158/ })
    expect(directions.length).toBeGreaterThanOrEqual(2)
    directions.forEach((link) =>
      expect(link).toHaveAttribute(
        'href',
        'https://www.google.com/maps/dir/?api=1&destination=9259+US-158%2C+Stokesdale%2C+NC+27357'
      )
    )
    expect(screen.getByRole('link', { name: 'Call 336-402-3351' })).toHaveAttribute(
      'href',
      'tel:+13364023351'
    )
    const styleText = Array.from(container.querySelectorAll('style'))
      .map((style) => style.textContent ?? '')
      .join(' ')
    expect(styleText).toContain('.anb-visit-hero{background:var(--anb-hero-gradient)')
  })

  it('keeps service times, morning-prayer invitation wording, and contact links', () => {
    const { container } = render(<VisitPage />)
    const main = within(container.querySelector('main#main-content') as HTMLElement)
    expect(screen.getByRole('heading', { name: 'Service times' })).toBeInTheDocument()
    expect(screen.getByText('10:45–11:30 a.m.')).toBeInTheDocument()
    expect(screen.getByText('11:00 a.m.–12:00 p.m.')).toBeInTheDocument()
    expect(screen.getByText(/pray every morning/)).toBeInTheDocument()
    expect(screen.getByText(/by invitation/)).toBeInTheDocument()
    expect(screen.getByText(/rather than simply showing up/)).toBeInTheDocument()
    const phones = main.getAllByRole('link', { name: '336-402-3351' })
    expect(phones.length).toBeGreaterThanOrEqual(2)
    phones.forEach((link) => expect(link).toHaveAttribute('href', 'tel:+13364023351'))
    expect(main.getAllByRole('link', { name: 'anbmins@gmail.com' })[0]).toHaveAttribute(
      'href',
      'mailto:anbmins@gmail.com'
    )
  })

  it('shows the inside photo in the tap-to-view viewer with next-step links', () => {
    const { container } = render(<VisitPage />)
    const main = within(container.querySelector('main#main-content') as HTMLElement)
    const photo = screen.getByRole('button', {
      name: 'View Inside the church, Pastor Frazier at the pulpit full size',
    })
    expect(photo).toHaveAttribute('src', '/church-assets/church-interior-pulpit.jpg')
    expect(photo).toHaveClass('anb-lb-open')
    expect(screen.getByText(/Tap the photo to view it full size/)).toBeInTheDocument()
    const expectSection = within(screen.getByRole('region', { name: 'What to expect' }))
    expect(expectSection.getByRole('link', { name: 'Kids & Families' })).toHaveAttribute(
      'href',
      '/kids-faith'
    )
    expect(screen.getByRole('link', { name: 'Watch on YouTube' })).toHaveAttribute('href', '/watch')
    expect(screen.getByRole('link', { name: 'Listen to the Podcast' })).toHaveAttribute(
      'href',
      '/listen'
    )
    // No giving ask and no visit-today wording on the Ads landing page.
    expect(main.queryByText(/give/i)).not.toBeInTheDocument()
    expect(main.queryByText(/visit today|come today|join us today/i)).not.toBeInTheDocument()
  })

  it('menu Visit link lands on the standard page, not the old hash route', () => {
    render(<VisitPage />)
    const nav = screen.getByRole('navigation', { name: 'Main', hidden: true })
    const visit = within(nav).getByRole('link', { name: 'Visit', hidden: true })
    expect(visit).toHaveAttribute('href', '/visit/')
  })
})
