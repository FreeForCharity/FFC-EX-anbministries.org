import { fireEvent, render, screen } from '@testing-library/react'
import KidsFaithPage from '@/app/kids-faith/page'
import KidsPrintBookPage from '@/app/kids-faith/print-book/page'
import { openLightbox } from '@/lib/imageLightbox'

jest.mock('@/lib/imageLightbox', () => ({
  initImageLightbox: jest.fn(),
  openLightbox: jest.fn(),
}))

describe('Kids 2-page book', () => {
  it('lists this week’s book with matching praise story and coloring', () => {
    render(<KidsFaithPage />)
    expect(screen.getByRole('heading', { name: /This Week’s Kids Book/ })).toBeInTheDocument()
    expect(screen.getByAltText(/Page 1: Praise the Lord story/)).toBeInTheDocument()
    expect(screen.getByAltText(/Page 2: Praise the Lord coloring page/)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Read Page 1' })).toHaveAttribute(
      'href',
      expect.stringContaining('kids-book-psalm-150-6-page1.svg')
    )
    expect(screen.getByRole('link', { name: 'Coloring Page' })).toHaveAttribute(
      'href',
      expect.stringContaining('kids-book-psalm-150-6-page2.svg')
    )
    expect(screen.getByRole('link', { name: /Download \/ Print Book/ })).toHaveAttribute(
      'href',
      '/kids-faith/print-book/'
    )
    expect(
      screen.getByText(/color the children praising the Lord together on the next page/)
    ).toBeInTheDocument()
    expect(screen.queryByText(/Jonah/)).not.toBeInTheDocument()
  })

  it('shows a past coloring week from the dropdown', () => {
    render(<KidsFaithPage />)
    fireEvent.change(screen.getByLabelText('Choose a past week'), {
      target: { value: '2026-12-20' },
    })
    expect(screen.getByAltText(/A Touch From The Lord/)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Download & Print/ })).toBeInTheDocument()
    fireEvent.click(screen.getByAltText(/A Touch From The Lord/))
    fireEvent.click(screen.getByRole('button', { name: /Open Full Size \/ Print/ }))
    expect(openLightbox).toHaveBeenCalledTimes(2)
    fireEvent.change(screen.getByLabelText('Choose a past week'), { target: { value: '' } })
    expect(screen.getByText(/Pick a week/)).toBeInTheDocument()
  })

  it('print book page has both pages', () => {
    render(<KidsPrintBookPage />)
    window.print = jest.fn()
    fireEvent.click(screen.getByRole('button', { name: /Print Both Pages/ }))
    expect(window.print).toHaveBeenCalled()
    expect(screen.getByAltText(/Page 1:/)).toBeInTheDocument()
    expect(screen.getByAltText(/Page 2:/)).toBeInTheDocument()
  })
})
