// PROPOSED STRUCTURE ONLY — zero listings until Administrator verifies each
// with a "Verified on" date. A9 Triad resources: Greensboro, Winston-Salem,
// High Point. Route by ZIP/county. No guarantees. Modest Needs excluded.
import Link from 'next/link'
import SiteHeader from '@/components/church-site/SiteHeader'
import { pageMetadata } from '@/lib/pageMetadata'

export const metadata = pageMetadata({
  title: 'Community Resources — Greensboro, Winston-Salem, High Point',
  description:
    'Verified local help across the Triad: food, diapers, shelter, transport and more. Availability changes — call to confirm.',
  path: '/community-resources',
})

// Administrator supplies/verifies. Shape only — do not publish invented listings.
// { city: 'Greensboro' | 'Winston-Salem' | 'High Point', category, name, detail,
//   phoneLabel, phoneHref, websiteLabel, websiteHref, verifiedOn: 'YYYY-MM-DD' }
const resources: Array<Record<string, string>> = []

export default function CommunityResourcesPage() {
  return (
    <>
      <SiteHeader />
      <main
        id="main-content"
        style={{ maxWidth: 960, margin: '0 auto', padding: '2rem 1rem 4rem' }}
      >
        <h1>Community Resources</h1>
        <p>
          Help across Greensboro, Winston-Salem and High Point, through the organizations listed
          here. Availability changes, so please call to confirm. We cannot guarantee aid in every
          city — we will help you find who can.
        </p>
        <p>
          Start here any time: <strong>NC 211</strong> — dial 2-1-1 or call{' '}
          <a href="tel:+18888921162">1-888-892-1162</a> for free, confidential local help, including
          utility and bill help.
        </p>
        {resources.length === 0 ? (
          <p>
            Verified listings are being prepared. Until they are posted, please use NC 211 above or{' '}
            <Link href="/need-help/">tell us what you need</Link> — we reply within 2 business days.
          </p>
        ) : (
          resources.map((r) => (
            <article
              key={r.name}
              style={{
                border: '1px solid #DCE8F2',
                borderRadius: 12,
                padding: 16,
                marginBottom: 12,
              }}
            >
              <h2>{r.name}</h2>
              <p>
                {r.city} · {r.category}
              </p>
              <p>{r.detail}</p>
              <p>
                <a href={r.phoneHref}>{r.phoneLabel}</a> ·{' '}
                <a href={r.websiteHref}>{r.websiteLabel}</a>
              </p>
              <p>Verified on: {r.verifiedOn}</p>
            </article>
          ))
        )}
      </main>
    </>
  )
}
