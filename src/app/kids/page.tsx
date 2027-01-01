// PROPOSED clean URL — preview only. Same HashRedirect pattern as /give.
import type { Metadata } from 'next'
import HashRedirect from '@/components/HashRedirect'
import { pageMetadata } from '@/lib/pageMetadata'

export const metadata: Metadata = {
  ...pageMetadata({
    title: 'Kids & Families',
    description: 'Kids & Families — A New Beginning Triad Church of Faith, Stokesdale, NC.',
    path: '/kids',
  }),
  robots: { index: false, follow: true },
}

export default function KidsAndFamiliesRedirect() {
  return <HashRedirect hashRoute="kids" label="Kids & Families" />
}
