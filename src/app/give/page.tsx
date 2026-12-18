import type { Metadata } from 'next'
import HashRedirect from '@/components/HashRedirect'
import { pageMetadata } from '@/lib/pageMetadata'

// /give is the short address printed on the Give page. The page itself is the
// hash route /#/give, so this route only forwards visitors there.
export const metadata: Metadata = {
  ...pageMetadata({
    title: 'Give',
    description: 'Every way to give to the church, on one page.',
    path: '/give',
  }),
  robots: { index: false, follow: true },
}

export default function GiveRedirect() {
  return <HashRedirect hashRoute="give" label="Give" />
}
