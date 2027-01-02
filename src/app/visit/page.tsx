// Plan Your Visit standard (Justin approved exact preview Dec 31, 2026):
// standard fading-gradient hero (same as Watch/Listen) keeping the Home > Plan Your Visit breadcrumb,
// Sunday/Tuesday/Stokesdale chips, Directions + Call buttons on the first
// screen, service-times / address / what-to-expect cards with the inside
// photo. No giving ask, no visit-today wording — safe as the Google Ads
// Brand/Local landing page, including Jan 1 when the building is closed.
import Link from 'next/link'
import SiteHeader from '@/components/church-site/SiteHeader'
import ImageLightboxInit from '@/components/ImageLightboxInit'
import { assetPath } from '@/lib/assetPath'
import { pageMetadata } from '@/lib/pageMetadata'

export const metadata = pageMetadata({
  title: 'Plan Your Visit',
  description:
    "You're welcome here. Join Pastors James & Lorraine Frazier in Stokesdale, NC — Sunday Service 10:45 a.m., Tuesday Service 11:00 a.m., 9259 US-158. We walk by faith, not by sight (2 Cor 5:7).",
  path: '/visit',
})

const DIRECTIONS_URL =
  'https://www.google.com/maps/dir/?api=1&destination=9259+US-158%2C+Stokesdale%2C+NC+27357'

const visitCss = `
.anb-visit{background:var(--anb-page-bg);color:#16233f;line-height:1.6}
.anb-visit-hero{background:var(--anb-hero-gradient);color:#fff;position:relative;padding:20px 0 26px}
.anb-visit-hero::after{content:"";position:absolute;left:0;right:0;bottom:0;height:6px;background:var(--anb-hero-gold-rule)}
.anb-visit-wrap{max-width:1080px;margin:0 auto;padding:0 16px}
.anb-visit-crumb{font-size:15px;font-weight:700;color:#dceeff;margin:0;text-shadow:0 1px 10px rgba(0,47,82,.65)}
.anb-visit-crumb a{color:#fff;font-weight:800;text-decoration:underline;text-underline-offset:3px}
.anb-visit-pill{display:inline-block;background:#16233f;color:#efe3af;padding:7px 13px;border-radius:999px;font-size:12px;letter-spacing:.08em;font-weight:800;margin:16px 0 0;text-transform:uppercase}
.anb-visit h1{color:#fff;font-size:46px;line-height:1.05;margin:12px 0 8px}
.anb-visit-hero .intro{max-width:760px;line-height:1.45;font-size:18px;font-weight:650;color:#dceeff;margin:0;text-shadow:0 1px 10px rgba(0,47,82,.65)}
.anb-visit-rule{height:4px;background:#e8c594;width:92px;border-radius:99px;margin:18px 0}
.anb-visit-chips{display:flex;flex-wrap:wrap;gap:6px 18px;margin-top:14px;background:rgba(0,47,82,.55);border-left:4px solid #e8c594;border-radius:12px;padding:12px 16px}
.anb-visit-chip{color:#fff;font-size:15px;font-weight:800;text-shadow:0 1px 2px rgba(0,47,82,.95),0 0 14px rgba(0,47,82,.85)}
.anb-visit-hero-btns{display:flex;flex-wrap:wrap;gap:10px;margin-top:16px}
.anb-visit-hero-btns a{display:inline-flex;align-items:center;justify-content:center;background:#16233f;color:#fff;text-decoration:none;font-weight:800;font-size:16px;border-radius:999px;padding:13px 22px;min-height:52px}
.anb-visit-hero-btns a.alt{background:#fff;color:#16233f;border:2px solid #004a82}
.anb-visit-main{padding-top:18px;padding-bottom:90px}
.anb-visit-grid{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.anb-visit-card{background:#fff;border-radius:16px;padding:20px;box-shadow:0 2px 10px rgba(0,0,0,.12);margin-bottom:16px}
.anb-visit-grid .anb-visit-card{margin-bottom:0}
.anb-visit-label{color:#0077b6;font-size:12px;font-weight:800;letter-spacing:.09em;text-transform:uppercase}
.anb-visit-card h2{font-size:27px;line-height:1.15;margin:7px 0 10px;color:#16233f}
.anb-visit-card p{font-size:16.5px;line-height:1.5;margin:0 0 14px}
.anb-visit-card p:last-child{margin-bottom:0}
.anb-visit-times p{margin:0 0 12px}
.anb-visit-times strong{font-size:17px}
.anb-visit-btn{display:flex;align-items:center;justify-content:center;text-align:center;background:#0077b6;color:#fff;text-decoration:none;font-weight:800;font-size:17px;border-radius:999px;padding:14px 18px;margin:14px 0 12px;min-height:52px}
.anb-visit a.under{color:#006da8;font-weight:800;text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:3px}
.anb-visit-photo{width:100%;height:auto;border-radius:12px;display:block}
.anb-visit-caption{font-size:14px;color:#52657d;font-weight:600;margin-top:8px}
.anb-visit-note{background:#eef6fb;border-left:5px solid #0095d8;border-radius:10px;padding:13px 15px;margin-top:14px}
.anb-visit-note p{margin:0;font-size:15px}
.anb-visit-footer{margin-top:18px;background:#16233f;color:#fff;border-radius:14px;padding:17px 19px;line-height:1.55}
.anb-visit-footer p{margin:0 0 12px}
.anb-visit-footer p:last-child{margin-bottom:0}
.anb-visit-footer a{color:#fff;font-weight:800;text-decoration:underline;text-underline-offset:3px}
@media(max-width:640px){.anb-visit h1{font-size:38px}.anb-visit-hero .intro{font-size:17px}.anb-visit-grid{grid-template-columns:1fr}.anb-visit-card h2{font-size:25px}.anb-visit-hero-btns{flex-direction:column}.anb-visit-hero-btns a{text-align:center;white-space:nowrap}}
`

export default function VisitPage() {
  return (
    <>
      <SiteHeader />
      <ImageLightboxInit />
      <style>{visitCss}</style>
      <div className="anb-visit">
        <main id="main-content">
          <div className="anb-visit-hero">
            <div className="anb-visit-wrap">
              <nav aria-label="Breadcrumb" className="anb-visit-crumb">
                <Link href="/">Home</Link> &gt; <span aria-current="page">Plan Your Visit</span>
              </nav>
              <p className="anb-visit-pill">Plan Your Visit • You&apos;re Welcome Here</p>
              <h1>You&apos;re welcome here.</h1>
              <p className="intro">
                Join Pastors James &amp; Lorraine Frazier in Stokesdale, NC. We walk by faith, not
                by sight (2 Cor 5:7).
              </p>
              <div className="anb-visit-rule" aria-hidden="true" />
              <div className="anb-visit-chips">
                <span className="anb-visit-chip">Sunday 10:45 a.m.</span>
                <span className="anb-visit-chip">Tuesday 11:00 a.m.</span>
                <span className="anb-visit-chip">Stokesdale, NC</span>
              </div>
              <div className="anb-visit-hero-btns">
                <a
                  href={DIRECTIONS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-analytics-event="directions_click"
                  aria-label="Get directions to 9259 US-158, Stokesdale, NC 27357 on Google Maps"
                >
                  Get Directions →
                </a>
                <a className="alt" href="tel:+13364023351" data-analytics-event="call_click">
                  Call 336-402-3351
                </a>
              </div>
            </div>
          </div>
          <div className="anb-visit-wrap anb-visit-main">
            <div className="anb-visit-grid">
              <section aria-label="Service times" className="anb-visit-card anb-visit-times">
                <div className="anb-visit-label">When We Meet</div>
                <h2>Service times</h2>
                <p>
                  <strong>Sunday Service</strong>
                  <br />
                  10:45–11:30 a.m.
                </p>
                <p>
                  <strong>Tuesday Service</strong>
                  <br />
                  11:00 a.m.–12:00 p.m.
                </p>
                <div className="anb-visit-note">
                  <p>
                    <strong>Morning prayer:</strong> Pastors James &amp; Lorraine Frazier pray every
                    morning. Monday–Saturday 8:30 a.m. prayer requests are lifted by phone, by
                    invitation — please call, message, or use the website form to join, rather than
                    simply showing up.
                  </p>
                </div>
              </section>
              <section aria-label="Where to find us" className="anb-visit-card">
                <div className="anb-visit-label">Where to Find Us</div>
                <h2>9259 US-158</h2>
                <p>
                  <a
                    className="under"
                    href={DIRECTIONS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-analytics-event="directions_click"
                    aria-label="Get directions to 9259 US-158, Stokesdale, NC 27357 on Google Maps"
                  >
                    9259 US-158, Stokesdale, NC 27357
                  </a>
                  <br />
                  Tap the address for directions.
                </p>
                <a
                  className="anb-visit-btn"
                  href={DIRECTIONS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-analytics-event="directions_click"
                  aria-label="Get directions to 9259 US-158, Stokesdale, NC 27357 on Google Maps"
                >
                  Get Directions →
                </a>
                <p>
                  Call{' '}
                  <a className="under" href="tel:+13364023351" data-analytics-event="call_click">
                    336-402-3351
                  </a>
                  <br />
                  Email{' '}
                  <a className="under" href="mailto:anbmins@gmail.com">
                    anbmins@gmail.com
                  </a>
                </p>
              </section>
            </div>
            <section
              aria-label="What to expect"
              className="anb-visit-card"
              style={{ marginTop: 16 }}
            >
              <div className="anb-visit-label">What to Expect</div>
              <h2>Come as you are</h2>
              <img
                className="anb-visit-photo anb-lb-open"
                src={assetPath('/church-assets/church-interior-pulpit.jpg')}
                alt="Inside the church, Pastor Frazier at the pulpit"
                width={1200}
                height={638}
              />
              <p className="anb-visit-caption">
                Inside A New Beginning Triad Church of Faith. Tap the photo to view it full size.
              </p>
              <p style={{ marginTop: 14 }}>
                You will be welcomed, hear a plain teaching from the Bible, and have a chance to
                pray. There is no pressure — come, listen, and take your next step when you are
                ready.
              </p>
              <p>
                Bringing kids? See{' '}
                <Link className="under" href="/kids-faith/">
                  Kids &amp; Families
                </Link>{' '}
                for this week&apos;s free Kids Faith book and coloring page.
              </p>
              <p>
                Want to hear a teaching first?{' '}
                <Link className="under" href="/watch/">
                  Watch on YouTube
                </Link>{' '}
                or{' '}
                <Link className="under" href="/listen/">
                  Listen to the Podcast
                </Link>
                .
              </p>
            </section>
            <div className="anb-visit-footer">
              <p>
                <strong>Questions before you come?</strong> Call{' '}
                <a href="tel:+13364023351" data-analytics-event="call_click">
                  336-402-3351
                </a>{' '}
                or email <a href="mailto:anbmins@gmail.com">anbmins@gmail.com</a> — we are glad to
                help you plan your visit.
              </p>
              <p>
                Quick Links: <Link href="/">Home</Link> · <Link href="/watch/">Watch</Link> ·{' '}
                <Link href="/kids-faith/">Kids &amp; Families</Link> ·{' '}
                <Link href="/help-and-hope/">Help &amp; Hope</Link> ·{' '}
                <Link href="/need-help/">Need Help</Link>
              </p>
            </div>
          </div>
        </main>
      </div>
    </>
  )
}
