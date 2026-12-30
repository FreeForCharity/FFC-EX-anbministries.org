// PROPOSED clean URL — preview only. Same HashRedirect pattern as /give.
import type { Metadata } from 'next'
import HashRedirect from '@/components/HashRedirect'
import { pageMetadata } from '@/lib/pageMetadata'

export const metadata: Metadata = {
  ...pageMetadata({
    title: 'Plan Your Visit',
    description: 'Plan Your Visit — A New Beginning Triad Church of Faith, Stokesdale, NC.',
    path: '/visit',
  }),
  robots: { index: false, follow: true },
}

export default function PlanYourVisitRedirect() {
  return <HashRedirect hashRoute="plan-your-visit" label="Plan Your Visit" />
}
