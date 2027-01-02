// Help & Hope standard (Justin approved moving forward with the same
// standard Dec 31, 2026): standard fading-gradient hero (same as
// Watch/Listen), Home > Help & Hope breadcrumb, guardrails up front,
// routing cards. Reuses existing pages only; does not replace Need Help form.
import Link from 'next/link'
import SiteHeader from '@/components/church-site/SiteHeader'
import { pageMetadata } from '@/lib/pageMetadata'

export const metadata = pageMetadata({
  title: 'Help & Hope',
  description:
    'You don\u2019t have to carry it alone. Prayer, practical help, local resources across Greensboro, Winston-Salem and High Point, and a warm welcome in Stokesdale, NC.',
  path: '/help-and-hope',
})

const helpCss = `
.anb-std{background:var(--anb-page-bg);color:#16233f;line-height:1.6}
.anb-std-hero{background:var(--anb-hero-gradient);color:#fff;position:relative;padding:20px 0 26px}
.anb-std-hero::after{content:"";position:absolute;left:0;right:0;bottom:0;height:6px;background:var(--anb-hero-gold-rule)}
.anb-std-wrap{max-width:1080px;margin:0 auto;padding:0 16px}
.anb-std-crumb{font-size:15px;font-weight:700;color:#dceeff;margin:0;text-shadow:0 1px 10px rgba(0,47,82,.65)}
.anb-std-crumb a{color:#fff;font-weight:800;text-decoration:underline;text-underline-offset:3px}
.anb-std-pill{display:inline-block;background:#16233f;color:#efe3af;padding:7px 13px;border-radius:999px;font-size:12px;letter-spacing:.08em;font-weight:800;margin:16px 0 0;text-transform:uppercase}
.anb-std h1{color:#fff;font-size:46px;line-height:1.05;margin:12px 0 8px}
.anb-std-hero .intro{max-width:760px;line-height:1.45;font-size:18px;font-weight:650;color:#dceeff;margin:0;text-shadow:0 1px 10px rgba(0,47,82,.65)}
.anb-std-rule{height:4px;background:#e8c594;width:92px;border-radius:99px;margin:18px 0}
.anb-std-chips{display:flex;flex-wrap:wrap;gap:6px 18px;margin-top:14px;background:rgba(0,47,82,.55);border-left:4px solid #e8c594;border-radius:12px;padding:12px 16px}
.anb-std-chip{color:#fff;font-size:15px;font-weight:800;text-shadow:0 1px 2px rgba(0,47,82,.95),0 0 14px rgba(0,47,82,.85)}
.anb-std-hero-btns{display:flex;flex-wrap:wrap;gap:10px;margin-top:16px}
.anb-std-hero-btns a{display:inline-flex;align-items:center;justify-content:center;background:#16233f;color:#fff;text-decoration:none;font-weight:800;font-size:16px;border-radius:999px;padding:13px 22px;min-height:52px}
.anb-std-hero-btns a.alt{background:#fff;color:#16233f;border:2px solid #004a82}
.anb-std-main{padding-top:18px;padding-bottom:90px}
.anb-std-grid{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.anb-std-card{background:#fff;border-radius:16px;padding:20px;box-shadow:0 2px 10px rgba(0,0,0,.12);margin-bottom:16px}
.anb-std-grid .anb-std-card{margin-bottom:0}
.anb-std-label{color:#0077b6;font-size:12px;font-weight:800;letter-spacing:.09em;text-transform:uppercase}
.anb-std-card h2{font-size:27px;line-height:1.15;margin:7px 0 10px;color:#16233f}
.anb-std-card p{font-size:16.5px;line-height:1.5;margin:0 0 14px}
.anb-std-card p:last-child{margin-bottom:0}
.anb-std-btn{display:flex;align-items:center;justify-content:center;text-align:center;background:#0077b6;color:#fff;text-decoration:none;font-weight:800;font-size:17px;border-radius:999px;padding:14px 18px;margin:14px 0 12px;min-height:52px}
.anb-std a.under{color:#006da8;font-weight:800;text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:3px}
.anb-std-note{background:#eef6fb;border-left:5px solid #0095d8;border-radius:10px;padding:13px 15px;margin-top:14px}
.anb-std-note p{margin:0;font-size:15px}
.anb-std-footer{margin-top:18px;background:#16233f;color:#fff;border-radius:14px;padding:17px 19px;line-height:1.55}
.anb-std-footer p{margin:0 0 12px}
.anb-std-footer p:last-child{margin-bottom:0}
.anb-std-footer a{color:#fff;font-weight:800;text-decoration:underline;text-underline-offset:3px}
@media(max-width:640px){.anb-std h1{font-size:38px}.anb-std-hero .intro{font-size:17px}.anb-std-grid{grid-template-columns:1fr}.anb-std-card h2{font-size:25px}.anb-std-hero-btns{flex-direction:column}.anb-std-hero-btns a{text-align:center;white-space:nowrap}}
`

export default function HelpAndHopePage() {
  return (
    <>
      <SiteHeader />
      <style>{helpCss}</style>
      <div className="anb-std">
        <main id="main-content">
          <div className="anb-std-hero">
            <div className="anb-std-wrap">
              <nav aria-label="Breadcrumb" className="anb-std-crumb">
                <Link href="/">Home</Link> &gt; <span aria-current="page">Help &amp; Hope</span>
              </nav>
              <p className="anb-std-pill">Help &amp; Hope • You&apos;re Welcome Here</p>
              <h1>You don&apos;t have to carry it alone.</h1>
              <p className="intro">
                Tell us what you need — we will point you to the right next step. We reply within 2
                business days. We cannot promise to meet every need — we will help you find who can.
                For utility or bill help, call NC 211 (dial 2-1-1).
              </p>
              <div className="anb-std-rule" aria-hidden="true" />
              <div className="anb-std-chips">
                <span className="anb-std-chip">Reply within 2 business days</span>
                <span className="anb-std-chip">Utility / bill help: NC 211</span>
                <span className="anb-std-chip">Stokesdale, NC</span>
              </div>
              <div className="anb-std-hero-btns">
                <Link href="/need-help/" data-analytics-event="need_help_form">
                  I Need Help →
                </Link>
                <Link className="alt" href="/#prayer" data-analytics-event="prayer_click">
                  I Need Prayer
                </Link>
              </div>
            </div>
          </div>
          <div className="anb-std-wrap anb-std-main">
            <div className="anb-std-grid">
              <section aria-label="I need help" className="anb-std-card">
                <div className="anb-std-label">Practical Help</div>
                <h2>I Need Help</h2>
                <p>Tell us what you are facing. We reply within 2 business days.</p>
                <div className="anb-std-note">
                  <p>
                    We cannot promise to meet every need, and we do not pay utility or other bills —
                    for that help, call NC 211 (dial 2-1-1).
                  </p>
                </div>
                <Link
                  className="anb-std-btn"
                  href="/need-help/"
                  data-analytics-event="need_help_form"
                >
                  Start the Need Help Form →
                </Link>
                <p>
                  Call{' '}
                  <a className="under" href="tel:+13364023351" data-analytics-event="call_click">
                    336-402-3351
                  </a>{' '}
                  or email{' '}
                  <a className="under" href="mailto:anbmins@gmail.com">
                    anbmins@gmail.com
                  </a>
                </p>
              </section>
              <section aria-label="I need prayer" className="anb-std-card">
                <div className="anb-std-label">Prayer</div>
                <h2>I Need Prayer</h2>
                <p>
                  Pastors James &amp; Lorraine Frazier pray every morning. Send a prayer request —
                  you don&apos;t have to carry it alone.
                </p>
                <p>
                  Monday–Saturday 8:30 a.m. prayer is by invitation, sometimes by phone — please
                  call, message, or use the website form to join.
                </p>
                <Link className="anb-std-btn" href="/#prayer" data-analytics-event="prayer_click">
                  Send a Prayer Request →
                </Link>
              </section>
              <section aria-label="New to faith" className="anb-std-card">
                <div className="anb-std-label">New to Faith?</div>
                <h2>Beginning Steps</h2>
                <p>Beginning Steps of Faith, in plain words.</p>
                <Link
                  className="anb-std-btn"
                  href="/beginning-steps/"
                  aria-label="New to Faith? Start with Step 1"
                >
                  Start with Step 1 →
                </Link>
              </section>
              <section aria-label="Food and local resources" className="anb-std-card">
                <div className="anb-std-label">Pick Your City</div>
                <h2>Food &amp; Local Resources</h2>
                <p>
                  Verified help across the Triad — pick your city:{' '}
                  <Link className="under" href="/community-resources/?city=greensboro">
                    Greensboro
                  </Link>
                  ·
                  <Link className="under" href="/community-resources/?city=winston-salem">
                    Winston-Salem
                  </Link>
                  ·
                  <Link className="under" href="/community-resources/?city=high-point">
                    High Point
                  </Link>
                  ·
                  <Link className="under" href="/community-resources/?city=stokesdale">
                    Stokesdale
                  </Link>
                </p>
                <div className="anb-std-note">
                  <p>For utility or bill help, call NC 211 (dial 2-1-1).</p>
                </div>
                <Link className="anb-std-btn" href="/community-resources/">
                  Food &amp; Local Resources →
                </Link>
              </section>
              <section aria-label="Watch a teaching" className="anb-std-card">
                <div className="anb-std-label">Teaching</div>
                <h2>Watch a Teaching</h2>
                <p>New teaching every week from Pastors James &amp; Lorraine Frazier.</p>
                <p>
                  <Link className="under" href="/watch/">
                    Watch on YouTube
                  </Link>
                  ·
                  <Link className="under" href="/listen/">
                    Listen to the Podcast
                  </Link>
                  ·
                  <Link className="under" href="/transcripts/">
                    Read a Teaching
                  </Link>
                </p>
              </section>
              <section aria-label="Plan your visit" className="anb-std-card">
                <div className="anb-std-label">Visit</div>
                <h2>Plan Your Visit</h2>
                <p>Sunday Service 10:45 a.m. · Stokesdale, NC. Come as you are.</p>
                <p>
                  <a
                    className="under"
                    href="https://www.google.com/maps/dir/?api=1&destination=9259+US-158%2C+Stokesdale%2C+NC+27357"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-analytics-event="directions_click"
                  >
                    9259 US-158, Stokesdale, NC 27357
                  </a>
                </p>
                <Link className="anb-std-btn" href="/visit/">
                  Plan Your Visit →
                </Link>
              </section>
            </div>
            <section
              aria-label="Kids and families"
              className="anb-std-card"
              style={{ marginTop: 16 }}
            >
              <div className="anb-std-label">Kids &amp; Families</div>
              <h2>Kids &amp; Families</h2>
              <p>
                A free weekly Kids Faith book — a Bible story, verse and simple prayer to read
                together, plus a coloring page.
              </p>
              <p>
                <Link className="under" href="/kids-faith/">
                  This Week&apos;s Story &amp; Coloring Page
                </Link>
                ·
                <Link className="under" href="/kids/">
                  Past Coloring Pages
                </Link>
              </p>
            </section>
            {/* Give stays below the welcome, never first. */}
            <section aria-label="Want to help someone else" className="anb-std-card">
              <p>
                Want to help someone else?{' '}
                <Link className="under" href="/why-we-give/">
                  Why we give
                </Link>
                ·
                <Link className="under" href="/give/">
                  Give
                </Link>
              </p>
            </section>
            <div className="anb-std-footer">
              <p>
                <strong>Be blessed.</strong> — Pastors James &amp; Lorraine Frazier
              </p>
              <p>
                Call{' '}
                <a href="tel:+13364023351" data-analytics-event="call_click">
                  336-402-3351
                </a>{' '}
                or email <a href="mailto:anbmins@gmail.com">anbmins@gmail.com</a>
              </p>
              <p>
                Quick Links: <Link href="/">Home</Link> · <Link href="/need-help/">Need Help</Link>·{' '}
                <Link href="/beginning-steps/">Beginning Steps</Link> ·
                <Link href="/kids-faith/">Kids &amp; Families</Link> ·
                <Link href="/visit/">Plan Your Visit</Link>
              </p>
            </div>
          </div>
        </main>
      </div>
    </>
  )
}
