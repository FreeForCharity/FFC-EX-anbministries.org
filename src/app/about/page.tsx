// PROPOSED clean URL — preview only. Same HashRedirect pattern as /give.
import type { Metadata } from 'next'
import HashRedirect from '@/components/HashRedirect'
import { pageMetadata } from '@/lib/pageMetadata'

export const metadata: Metadata = {
  ...pageMetadata({
    title: 'About',
    description: 'About — A New Beginning Triad Church of Faith, Stokesdale, NC.',
    path: '/about',
  }),
  robots: { index: false, follow: true },
}

export default function AboutRedirect() {
  return <HashRedirect hashRoute="our-story" label="About" />
}
