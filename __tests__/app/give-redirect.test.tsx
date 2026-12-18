import React from 'react'
import { render, screen } from '@testing-library/react'
import GivePage, { metadata as giveMeta } from '../../src/app/give/page'
import GivingPage, { metadata as givingMeta } from '../../src/app/giving/page'

jest.mock('../../src/lib/replaceLocation', () => ({ replaceLocation: jest.fn() }))
// eslint-disable-next-line import/first
import { replaceLocation } from '../../src/lib/replaceLocation'

describe('short Give addresses', () => {
  const replace = replaceLocation as jest.MockedFunction<typeof replaceLocation>

  beforeEach(() => replace.mockClear())
  it.each([
    ['/give', GivePage],
    ['/giving', GivingPage],
  ])('%s forwards to the Give page of the church site', (_path, Page) => {
    render(<Page />)
    expect(replace).toHaveBeenCalledWith('/#/give')
    expect(screen.getByRole('link', { name: 'Give' })).toHaveAttribute('href', '/#/give')
  })

  it('keeps the forwarding pages out of search results', () => {
    expect(giveMeta.robots).toEqual({ index: false, follow: true })
    expect(givingMeta.robots).toEqual({ index: false, follow: true })
  })
})
