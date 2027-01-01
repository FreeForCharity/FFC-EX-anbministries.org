import { fireEvent, render, screen } from '@testing-library/react'
import NeedHelpPage, { metadata } from '@/app/need-help/page'

describe('Need Help page', () => {
  it('exports page metadata for /need-help', () => {
    expect(metadata.title).toContain('Need Help')
    expect(metadata.alternates?.canonical).toContain('/need-help')
  })

  it('renders emergency, form, and resource links in the main landmark', () => {
    const { container } = render(<NeedHelpPage />)
    expect(container.querySelector('main#main-content')).not.toBeNull()
    expect(screen.getByRole('heading', { name: /need help/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Call 911' })).toHaveAttribute('href', 'tel:911')
    expect(screen.getByRole('link', { name: 'Call or text 988' })).toHaveAttribute(
      'href',
      'tel:988'
    )
    expect(screen.getByRole('link', { name: /open the request help form/i })).toHaveAttribute(
      'href',
      expect.stringContaining('docs.google.com/forms')
    )
    expect(
      screen.getByRole('heading', { name: 'Looking for food or local help near you?' })
    ).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Food & Local Resources/ })).toHaveAttribute(
      'href',
      '/community-resources'
    )
    expect(screen.getByText(/We cannot promise aid from any listing/)).toBeInTheDocument()
    expect(screen.getByText('NC 211')).toBeInTheDocument()
    expect(screen.getByText('Weaver House')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'A New Beginning home' })).toHaveAttribute('href', '/')
    expect(screen.getByRole('navigation', { name: 'Main' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Watch' })).toHaveAttribute('href', '/watch/')
  })

  it('lists verified phone and website resources for each help category', () => {
    render(<NeedHelpPage />)
    const categories = [
      'SNAP food assistance',
      'WIC',
      'Medicaid',
      'Housing',
      'Rent and eviction',
      'Utilities',
      'Jobs',
      'Childcare',
      'Transport',
      'Legal',
      'Domestic violence',
      'Mental health',
      'Seniors',
      'Veterans',
    ]
    for (const category of categories) {
      expect(screen.getAllByText(category).length).toBeGreaterThan(0)
    }
    expect(screen.getByRole('link', { name: /1-866-719-0141/ })).toHaveAttribute(
      'href',
      'tel:+18667190141'
    )
    expect(screen.getByRole('link', { name: 'medicaid.ncdhhs.gov' })).toHaveAttribute(
      'href',
      'https://medicaid.ncdhhs.gov/'
    )
    expect(screen.getByRole('link', { name: /336-273-7273/ })).toHaveAttribute(
      'href',
      'tel:+13362737273'
    )
    expect(screen.getByRole('link', { name: 'legalaidnc.org' })).toHaveAttribute(
      'href',
      'https://legalaidnc.org/apply/'
    )
  })

  it('matches the Plan Your Visit header height and navy background', () => {
    const { container } = render(<NeedHelpPage />)
    const styleText = Array.from(container.querySelectorAll('style'))
      .map((style) => style.textContent ?? '')
      .join(' ')
    expect(styleText).toContain('.anb-site-menu-btn')
    expect(styleText).toContain('min-height:48px')
    const main = container.querySelector('main#main-content')
    expect(main?.parentElement?.style.backgroundColor).toBe('rgb(7, 22, 37)')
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
