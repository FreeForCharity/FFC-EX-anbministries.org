// PROPOSED — preview only, not applied/published. A1 Help & Hope routing hub.
// Reuses existing pages only; does not replace Need Help form.
import Link from 'next/link'
import SiteHeader from '@/components/church-site/SiteHeader'
import { pageMetadata } from '@/lib/pageMetadata'

export const metadata = pageMetadata({
  title: 'Help & Hope',
  description:
    'You don’t have to carry it alone. Prayer, practical help, local resources across Greensboro, Winston-Salem and High Point, and a warm welcome in Stokesdale, NC.',
  path: '/help-and-hope',
})

const routes = [
  {
    title: 'I Need Help',
    text: 'Tell us what you need. We reply within 2 business days.',
    href: '/need-help/',
    event: 'need_help_form',
  },
  {
    title: 'I Need Prayer',
    text: 'Send a prayer request — you don’t have to carry it alone.',
    href: '/#prayer',
    event: 'prayer_click',
  },
  {
    title: 'New to Faith?',
    text: 'Beginning Steps of Faith, in plain words.',
    href: '/beginning-steps/',
  },
  {
    title: 'Food & Local Resources',
    text: 'Verified help across the Triad — pick your city: Greensboro, Winston-Salem or High Point.',
    href: '/community-resources/',
  },
  {
    title: 'Watch a Teaching',
    text: 'New teaching every week from Pastors James & Lorraine Frazier.',
    href: '/watch/',
  },
  {
    title: 'Plan Your Visit',
    text: 'Sunday 10:45 AM · Stokesdale, NC. Come as you are.',
    href: '/visit/',
  },
  {
    title: 'Kids & Families',
    text: 'A coloring page, Bible story and simple prayer each week.',
    href: '/kids/',
  },
]

export default function HelpAndHopePage() {
  return (
    <>
      <SiteHeader />
      <main
        id="main-content"
        style={{ maxWidth: 960, margin: '0 auto', padding: '2rem 1rem 4rem' }}
      >
        <h1>Help &amp; Hope</h1>
        <p>
          You don’t have to carry it alone. Tell us what you need — we will point you to the right
          next step.
        </p>
        <p>
          We reply within 2 business days. We cannot promise to meet every need — we will help you
          find who can. For utility or bill help, call NC 211 (dial 2-1-1).
        </p>
        <div style={{ display: 'grid', gap: 12 }}>
          {routes.map((r) => (
            <Link
              key={r.href}
              href={r.href}
              data-analytics-event={'event' in r ? r.event : undefined}
              style={{
                display: 'block',
                padding: '16px',
                border: '1px solid #DCE8F2',
                borderRadius: 12,
              }}
            >
              <strong>{r.title}</strong>
              <br />
              {r.text}
            </Link>
          ))}
        </div>
        {/* Give stays below the welcome, never first. */}
        <p style={{ marginTop: 32 }}>
          Want to help someone else? <Link href="/why-we-give/">Why we give</Link> ·{' '}
          <Link href="/give/">Give</Link>
        </p>
        <p>Be blessed, Pastors James &amp; Lorraine Frazier</p>
      </main>
    </>
  )
}
