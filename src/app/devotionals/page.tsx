// PROPOSED clean URL — preview only. Same HashRedirect pattern as /give.
import type { Metadata } from 'next'
import HashRedirect from '@/components/HashRedirect'
import { pageMetadata } from '@/lib/pageMetadata'

export const metadata: Metadata = {
  ...pageMetadata({
    title: 'Devotionals',
    description: 'Devotionals — A New Beginning Triad Church of Faith, Stokesdale, NC.',
    path: '/devotionals',
  }),
  robots: { index: false, follow: true },
}

export default function DevotionalsRedirect() {
  return <HashRedirect hashRoute="devotionals" label="Devotionals" />
}
