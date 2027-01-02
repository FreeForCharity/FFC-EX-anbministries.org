// Kids Faith 2-page book (Justin approved live Dec 31, 2026).
// Exact B template: lighter devotional blue, purposeful white outline frame
// with thin gold edge around the logo on page 1 — same outline every Sunday
// (standard: kids-book-standard/TEMPLATE-SPEC.md). Story, tie line, and
// coloring image match: Praise the Lord, Psalm 150:6 (Dec 27, 2026 teaching
// "Time to Praise God"). Parent-facing only. NO forms, NO chat, NO child data.
import Link from 'next/link'
import SiteHeader from '@/components/church-site/SiteHeader'
import ImageLightboxInit from '@/components/ImageLightboxInit'
import KidsPastWeeks from '@/components/KidsPastWeeks'
import { assetPath } from '@/lib/assetPath'
import { pageMetadata } from '@/lib/pageMetadata'

export const metadata = pageMetadata({
  title: 'Kids Faith Corner',
  description:
    'For parents and grandparents to share: a weekly 2-page Kids Book with a Bible story, verse, simple prayer, and coloring page from A New Beginning Triad Church of Faith.',
  path: '/kids-faith',
})

const PAGE1 = '/church-assets/kids-book-psalm-150-6-page1.svg'
const PAGE2 = '/church-assets/kids-book-psalm-150-6-page2.svg'

const kidsCss = `
.anb-kids{background:var(--anb-page-bg);color:#16233f;line-height:1.65}
/* Full-width top hero like Visit/Listen (Justin, Dec 31, 2026): gradient fills the full top edge-to-edge, flush under the header, no rounded inset card. */
.anb-kids-hero{background:var(--anb-hero-gradient);color:#fff;position:relative;padding:20px 0 26px}
.anb-kids-hero::after{content:"";position:absolute;left:0;right:0;bottom:0;height:6px;background:var(--anb-hero-gold-rule)}
.anb-kids-wrap{max-width:980px;margin:0 auto;padding:0 18px}
.anb-kids-main{padding-bottom:90px}
.anb-kids-crumb{font-size:15px;font-weight:700;color:#dceeff;margin:0;text-shadow:0 1px 10px rgba(0,47,82,.65)}
.anb-kids-crumb a{color:#fff;font-weight:800;text-decoration:underline;text-underline-offset:3px}
.anb-kids-eyebrow{letter-spacing:.16em;color:#ffffff;font-weight:700;font-size:13px;text-transform:uppercase;text-shadow:0 1px 2px rgba(0,47,82,.95),0 0 14px rgba(0,47,82,.85)}
.anb-kids h1{font-size:44px;line-height:1.05;margin:8px 0}
.anb-kids h2{font-size:32px;line-height:1.15;margin:0 0 10px;color:#0d1b3e}
.anb-kids h3{font-size:24px;margin:0 0 8px;color:#0d1b3e}
.anb-kids p{font-size:19px;margin:0 0 16px}
.anb-kids-hero p{color:#dceeff;max-width:720px;text-shadow:0 1px 10px rgba(0,47,82,.65)}
.anb-kids-card{background:#fff;border-radius:22px;padding:26px;box-shadow:0 8px 28px rgba(13,27,62,.09);border-top:6px solid #e8c594;margin-top:22px}
.anb-kids-card.blue{border-top-color:#0095d8}
.anb-kids-label{font-size:12px;letter-spacing:.15em;font-weight:800;color:#8a5f14;text-transform:uppercase}
.anb-kids-book{display:grid;grid-template-columns:1fr 1fr;gap:18px;margin:18px 0}
.anb-kids-book figure{margin:0}
.anb-kids-book img{width:100%;height:auto;display:block;border:1px solid #e5dcc8;border-radius:14px;background:#fff}
.anb-kids-book figcaption{font-weight:700;font-size:14px;text-align:center;padding:8px;color:#00679c}
.anb-kids-btn{display:inline-block;background:#004a82;color:#fff;text-decoration:none;font-weight:700;padding:14px 20px;border-radius:999px;margin:6px 6px 0 0;min-height:48px}
.anb-kids-btn.gold{background:#e8c594;color:#0d1b3e}
.anb-kids-btn.blue{background:#0077b6}
.anb-kids-verse{background:#fff7e6;border-left:6px solid #e8c594;border-radius:14px;padding:18px 20px;font-size:22px}
.anb-kids-question{background:#eaf3ff;border-radius:14px;padding:16px 18px;font-size:19px}
.anb-kids-grid{display:grid;grid-template-columns:1fr 1fr;gap:20px}
.anb-kids-small{font-size:16px;color:#4b5872}
@media(max-width:700px){.anb-kids-book,.anb-kids-grid{grid-template-columns:1fr}.anb-kids h1{font-size:36px}.anb-kids-card{padding:22px}.anb-kids p{font-size:18px}.anb-kids-btn{display:block;text-align:center;margin:10px 0 0}}
`

export default function KidsFaithPage() {
  return (
    <>
      <SiteHeader />
      <ImageLightboxInit />
      <style>{kidsCss}</style>
      <main id="main-content" className="anb-kids">
        <section className="anb-kids-hero">
          <div className="anb-kids-wrap">
            <nav aria-label="Breadcrumb" className="anb-kids-crumb">
              <Link href="/">Home</Link> &gt; <span aria-current="page">Kids &amp; Families</span>
            </nav>
            <div className="anb-kids-eyebrow" style={{ marginTop: 16 }}>
              Welcome, families!
            </div>
            <h1>Kids Faith Corner</h1>
            <p>
              <strong>Pastors James &amp; Lorraine Frazier</strong>
            </p>
            <p>
              A Bible story, a verse, a simple prayer, and a coloring page each week — for parents,
              grandparents, and caregivers to share together.
            </p>
          </div>
        </section>

        <div className="anb-kids-wrap anb-kids-main">
          <section className="anb-kids-card">
            <div className="anb-kids-label">This week</div>
            <h2>This Week’s Kids Book — Story and Coloring Page</h2>
            <p>
              <strong>Praise the Lord! — Psalm 150:6</strong>
              <br />
              Page 1 is the story to read together. Page 2 is the coloring page to print.
            </p>
            <div className="anb-kids-book">
              <figure>
                <img
                  src={assetPath(PAGE1)}
                  alt="Page 1: Praise the Lord story, verse, and prayer — Psalm 150:6"
                  className="anb-lb-open"
                  width={1275}
                  height={1650}
                />
                <figcaption>PAGE 1 • READ TOGETHER</figcaption>
              </figure>
              <figure>
                <img
                  src={assetPath(PAGE2)}
                  alt="Page 2: Praise the Lord coloring page, Psalm 150:6"
                  className="anb-lb-open"
                  width={1275}
                  height={1650}
                />
                <figcaption>PAGE 2 • COLORING</figcaption>
              </figure>
            </div>
            <p>
              <a className="anb-kids-btn anb-lb-open" href={assetPath(PAGE1)}>
                Read Page 1
              </a>
              <a className="anb-kids-btn blue anb-lb-open" href={assetPath(PAGE2)}>
                Coloring Page
              </a>
              <Link className="anb-kids-btn gold" href="/kids-faith/print-book/">
                ⬇ Download / Print Book
              </Link>
            </p>
            <p className="anb-kids-small">
              Tap either page to view it full-size, with Download and Print in the viewer. Download
              / Print Book gives both pages together, letter size. Now let’s color the children
              praising the Lord together on the next page.
            </p>
            <div className="anb-kids-question">
              <strong>Ask your child:</strong> “What is one reason we can praise God today?”
            </div>
          </section>

          <div className="anb-kids-grid">
            <section className="anb-kids-card">
              <div className="anb-kids-label">Read it here too</div>
              <h3>Praise the Lord!</h3>
              <p>Psalm 150 tells us to praise God with music and glad hearts.</p>
              <p>
                We can praise Him with a trumpet, with a tambourine, and with our voices. We can
                lift our hands and thank Him.
              </p>
              <p>Everything that breathes can praise the Lord — children can praise Him too!</p>
              <div className="anb-kids-question">
                <strong>The lesson:</strong> God loves to hear His children praise Him.
              </div>
            </section>

            <section className="anb-kids-card blue">
              <div className="anb-kids-label">Verse to remember</div>
              <h3>Psalm 150:6</h3>
              <div className="anb-kids-verse">
                “Let every thing that hath breath praise the LORD. Praise ye the LORD.”
              </div>
              <p style={{ marginTop: 16 }}>
                <strong>Ask your child:</strong> “What is one way you can praise God today?”
              </p>
            </section>

            <section className="anb-kids-card">
              <div className="anb-kids-label">God loves you</div>
              <h3>You are not alone</h3>
              <p>God made you, God loves you, and God hears you when you pray.</p>
              <p>
                You don’t have to carry hard things alone — you can talk to God, and you can talk to
                the grown-ups who love you.
              </p>
            </section>

            <section className="anb-kids-card blue">
              <div className="anb-kids-label">How to pray</div>
              <h3>A simple prayer together</h3>
              <div className="anb-kids-verse">
                “Dear God, thank You for loving me. I praise You with my voice and my whole heart.
                Help me to thank You every day. In Jesus’ name, Amen.”
              </div>
              <p className="anb-kids-small" style={{ marginTop: 14 }}>
                Parents: short and honest is wonderful. Let them hear you thank God, and let them
                add their own words.
              </p>
            </section>
          </div>

          <KidsPastWeeks />

          <section className="anb-kids-card">
            <div className="anb-kids-label">Visit with your family</div>
            <h2>Sundays 10:45 a.m.</h2>
            <p>
              Tuesday prayer and teaching: 11 a.m.
              <br />A New Beginning Triad Church of Faith, 9259 US-158, Stokesdale, NC
            </p>
            <p>
              <Link className="anb-kids-btn" href="/visit/">
                Plan your visit
              </Link>
            </p>
            <p style={{ marginTop: 18 }}>
              Be blessed,
              <br />
              <strong>Pastors James &amp; Lorraine Frazier</strong>
            </p>
          </section>
        </div>
      </main>
    </>
  )
}
