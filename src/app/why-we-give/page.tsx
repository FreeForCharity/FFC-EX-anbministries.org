// PROPOSED STRUCTURE ONLY — exact wording/clip need parents + Justin approval.
// A7 Why We Give. Linked from Give/footer, NOT from Beginning Steps Step 1.
// No prosperity promises. Giving action -> /give (Zeffy first, 17% Other/$0 notice there).
import Link from 'next/link'
import SiteHeader from '@/components/church-site/SiteHeader'
import { pageMetadata } from '@/lib/pageMetadata'

export const metadata = pageMetadata({
  title: 'Why We Give',
  description:
    'Biblical giving in plain words, with no pressure — Pastors James & Lorraine Frazier.',
  path: '/why-we-give',
})

export default function WhyWeGivePage() {
  return (
    <>
      <SiteHeader />
      <main
        id="main-content"
        style={{ maxWidth: 820, margin: '0 auto', padding: '2rem 1rem 4rem' }}
      >
        <h1>Why We Give</h1>
        <p>
          <strong>Pastors James &amp; Lorraine Frazier</strong>
        </p>
        {/* [PARENTS-APPROVED WORDING SLOT: plain biblical giving, cheerful giver,
            no pressure, no prosperity promise. Clip slot: clean teaching segment
            per website-embed standard, captions from finished clip, no autoplay.] */}
        <p>
          Giving is worship, not a bill. Nobody here will pressure you. If this ministry has blessed
          you and you want to sow into it, every way to give is on one page.
        </p>
        <p>
          <Link href="/give/">Ways to give</Link>
        </p>
        <p>Be blessed, Pastors James &amp; Lorraine Frazier</p>
      </main>
    </>
  )
}
