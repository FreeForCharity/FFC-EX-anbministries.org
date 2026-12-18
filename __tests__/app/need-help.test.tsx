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
  })
})
