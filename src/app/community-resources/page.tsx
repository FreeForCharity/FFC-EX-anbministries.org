import SiteHeader from '@/components/church-site/SiteHeader'
import { pageMetadata } from '@/lib/pageMetadata'
import CommunityResourcesFilter from './CommunityResourcesFilter'

export const metadata = pageMetadata({
  title: 'Community Resources — Greensboro, Winston-Salem, High Point',
  description:
    'Verified local help across the Triad: pick Greensboro, Winston-Salem, High Point or Stokesdale, then the kind of help you need. Availability changes — call to confirm.',
  path: '/community-resources',
})

export default function CommunityResourcesPage() {
  return (
    <>
      <SiteHeader />
      <CommunityResourcesFilter />
    </>
  )
}
