import { render, screen } from '@testing-library/react'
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
    expect(screen.getByRole('link', { name: '911' })).toHaveAttribute('href', 'tel:911')
    expect(screen.getByRole('link', { name: '988' })).toHaveAttribute('href', 'tel:988')
    expect(screen.getByRole('link', { name: /open the request help form/i })).toHaveAttribute(
      'href',
      expect.stringContaining('docs.google.com/forms')
    )
    expect(screen.getByText('NC 211')).toBeInTheDocument()
    expect(screen.getByText('Weaver House')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'A New Beginning home' })).toHaveAttribute('href', '/')
    expect(screen.getByRole('navigation', { name: 'Main' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/')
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
})
