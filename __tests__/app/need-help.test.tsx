import { fireEvent, render, screen, within } from '@testing-library/react'
import NeedHelpPage, { metadata } from '@/app/need-help/page'

describe('Need Help page', () => {
  it('exports page metadata for /need-help', () => {
    expect(metadata.title).toContain('Need Help')
    expect(metadata.alternates?.canonical).toContain('/need-help')
  })

  it('renders the approved standard: breadcrumb, blue hero, chips, crisis first', () => {
    const { container } = render(<NeedHelpPage />)
    expect(container.querySelector('main#main-content')).not.toBeNull()
    const crumb = screen.getByRole('navigation', { name: 'Breadcrumb' })
    expect(crumb).toHaveTextContent('Home > Need Help')
    expect(
      screen.getByRole('heading', { level: 1, name: 'You are not alone.' })
    ).toBeInTheDocument()
    expect(screen.getByText('Reply within 2 business days')).toBeInTheDocument()
    expect(screen.getByText('No bill-payment help')).toBeInTheDocument()
    expect(screen.getByText('NC 211 for utilities')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Need help right now?' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Call 911' })).toHaveAttribute('href', 'tel:911')
    expect(screen.getByRole('link', { name: 'Call or text 988' })).toHaveAttribute(
      'href',
      'tel:988'
    )
    expect(screen.getAllByRole('link', { name: 'NC 211 (dial 2-1-1)' }).length).toBeGreaterThan(0)
    expect(screen.getByRole('link', { name: '1-888-892-1162' })).toHaveAttribute(
      'href',
      'tel:+18888921162'
    )
  })

  it('links to Community Resources instead of repeating the listings list', () => {
    render(<NeedHelpPage />)
    expect(
      screen.getByRole('heading', { name: 'Looking for food or local help near you?' })
    ).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Food & Local Resources/ })).toHaveAttribute(
      'href',
      '/community-resources'
    )
    expect(screen.getByText(/We cannot promise aid from any listing/)).toBeInTheDocument()
    // Listings live once on Community Resources; no duplicate long list here.
    expect(screen.queryByText('Weaver House')).not.toBeInTheDocument()
    expect(screen.queryByText('SNAP food assistance')).not.toBeInTheDocument()
  })

  it('keeps the request form, contact links, and no-bill guardrail', () => {
    const { container } = render(<NeedHelpPage />)
    const main = within(container.querySelector('main#main-content') as HTMLElement)
    expect(screen.getByRole('heading', { name: 'Tell us what you need' })).toBeInTheDocument()
    expect(main.getByRole('link', { name: /open the request help form/i })).toHaveAttribute(
      'href',
      expect.stringContaining('docs.google.com/forms')
    )
    expect(main.getByRole('link', { name: '336-402-3351' })).toHaveAttribute(
      'href',
      'tel:+13364023351'
    )
    expect(main.getByRole('link', { name: 'anbmins@gmail.com' })).toHaveAttribute(
      'href',
      'mailto:anbmins@gmail.com'
    )
    expect(screen.getByText(/does not offer utility or bill-payment help/)).toBeInTheDocument()
    expect(screen.getByText(/cannot promise to pay bills/)).toBeInTheDocument()
    expect(main.getByRole('link', { name: 'Help & Hope' })).toHaveAttribute(
      'href',
      '/help-and-hope'
    )
    expect(screen.getByRole('link', { name: 'A New Beginning home' })).toHaveAttribute('href', '/')
    expect(screen.getByRole('navigation', { name: 'Main' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Watch' })).toHaveAttribute('href', '/watch/')
  })

  it('uses the light-blue standard hero', () => {
    const { container } = render(<NeedHelpPage />)
    const styleText = Array.from(container.querySelectorAll('style'))
      .map((style) => style.textContent ?? '')
      .join(' ')
    expect(styleText).toContain('.anb-nh-hero{background:var(--anb-hero-gradient)')
    expect(styleText).toContain('.anb-site-menu-btn')
  })
})

describe('Need Help site header', () => {
  it('renders the standard menu with 8 links and opens it from the Menu button', () => {
    render(<NeedHelpPage />)
    const menuButton = screen.getByRole('button', { hidden: true })
    expect(menuButton).toHaveAttribute('aria-label', 'Menu')
    expect(menuButton).toHaveAttribute('aria-expanded', 'false')
    const nav = screen.getByRole('navigation', { name: 'Main', hidden: true })
    const links = Array.from(nav.querySelectorAll('a'))
    expect(links.map((link) => [link.textContent, link.getAttribute('href')])).toEqual([
      ['Visit', '/#/plan-your-visit'],
      ['Watch', '/watch/'],
      ['Listen', '/listen/'],
      ['Devotionals', '/#/devotionals'],
      ['Kids & Families', '/kids-faith/'],
      ['Help & Hope', '/help-and-hope/'],
      ['About', '/#/our-story'],
      ['Give', '/#/give'],
    ])
    fireEvent.click(menuButton)
    expect(menuButton).toHaveAttribute('aria-expanded', 'true')
    expect(nav).toHaveClass('anb-site-nav-links-open')
  })
})
