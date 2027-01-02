// Need Help standard (Justin approved exact preview Dec 31, 2026):
// standard fading-gradient hero (same as Watch/Listen), breadcrumb,
// guardrail chips, crisis card first,
// Food & Local Resources + Request Help cards. Community listings live once
// on /community-resources/; this page links there instead of repeating the
// long duplicate list. No guardrail weakened.
import Link from 'next/link'
import SiteHeader from '@/components/church-site/SiteHeader'
import { pageMetadata } from '@/lib/pageMetadata'

export const metadata = pageMetadata({
  title: 'Need Help',
  description:
    'You are not alone. Request help from A New Beginning Triad Church of Faith, or find food and local resources near Greensboro, Winston-Salem, High Point and Stokesdale. For utilities or bills, call NC 211.',
  path: '/need-help',
})

const FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSdtj_8LWteoE2c6DQ6sHrao8SVBnv7gT7iG1ZmW-myzwwKYlQ/viewform'

const needHelpCss = `
.anb-nh{background:var(--anb-page-bg);color:#16233f;line-height:1.6}
.anb-nh-hero{background:var(--anb-hero-gradient);color:#fff;position:relative;padding:20px 0 26px}
.anb-nh-hero::after{content:"";position:absolute;left:0;right:0;bottom:0;height:6px;background:var(--anb-hero-gold-rule)}
.anb-nh-wrap{max-width:1080px;margin:0 auto;padding:0 16px}
.anb-nh-crumb{font-size:15px;font-weight:700;color:#dceeff;margin:0;text-shadow:0 1px 10px rgba(0,47,82,.65)}
.anb-nh-crumb a{color:#fff;font-weight:800;text-decoration:underline;text-underline-offset:3px}
.anb-nh-pill{display:inline-block;background:#16233f;color:#efe3af;padding:7px 13px;border-radius:999px;font-size:12px;letter-spacing:.08em;font-weight:800;margin:16px 0 0;text-transform:uppercase}
.anb-nh h1{color:#fff;font-size:46px;line-height:1.05;margin:12px 0 8px}
.anb-nh-hero .intro{max-width:760px;line-height:1.45;font-size:18px;font-weight:650;color:#dceeff;margin:0;text-shadow:0 1px 10px rgba(0,47,82,.65)}
.anb-nh-rule{height:4px;background:#e8c594;width:92px;border-radius:99px;margin:18px 0}
.anb-nh-chips{display:flex;flex-wrap:wrap;gap:6px 18px;margin-top:14px;background:rgba(0,47,82,.55);border-left:4px solid #e8c594;border-radius:12px;padding:12px 16px}
.anb-nh-chip{color:#fff;font-size:15px;font-weight:800;text-shadow:0 1px 2px rgba(0,47,82,.95),0 0 14px rgba(0,47,82,.85)}
.anb-nh-main{padding-top:18px;padding-bottom:90px}
.anb-nh-crisis{background:#fff7f5;border:2px solid #c0392b;border-radius:16px;padding:17px 19px;margin-bottom:16px;box-shadow:0 2px 10px rgba(0,0,0,.06)}
.anb-nh-crisis h2{margin:0 0 9px;font-size:24px;color:#16233f}
.anb-nh-crisis p{margin:7px 0;font-size:17px;line-height:1.4}
.anb-nh a.under{color:#006da8;font-weight:800;text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:3px}
.anb-nh-grid{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.anb-nh-card{background:#fff;border-radius:16px;padding:20px;box-shadow:0 2px 10px rgba(0,0,0,.12)}
.anb-nh-label{color:#0077b6;font-size:12px;font-weight:800;letter-spacing:.09em;text-transform:uppercase}
.anb-nh-card h2{font-size:27px;line-height:1.15;margin:7px 0 10px;color:#16233f}
.anb-nh-card p{font-size:16.5px;line-height:1.5;margin:0 0 14px}
.anb-nh-btn{display:flex;align-items:center;justify-content:center;text-align:center;background:#0077b6;color:#fff;text-decoration:none;font-weight:800;font-size:17px;border-radius:999px;padding:14px 18px;margin:14px 0 12px;min-height:52px}
.anb-nh-btn.navy{background:#16233f}
.anb-nh-card .small{font-size:14px;color:#52657d;font-weight:600}
.anb-nh-note{background:#eef6fb;border-left:5px solid #0095d8;border-radius:10px;padding:13px 15px;margin-top:14px}
.anb-nh-note p{margin:0;font-size:15px}
.anb-nh-contact{font-size:16px;line-height:1.55}
.anb-nh-contact a{color:#006da8;font-weight:800;text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:3px}
.anb-nh-footer{margin-top:18px;background:#16233f;color:#fff;border-radius:14px;padding:17px 19px;line-height:1.55}
.anb-nh-footer p{margin:0 0 12px}
.anb-nh-footer p:last-child{margin-bottom:0}
.anb-nh-footer a{color:#fff;font-weight:800;text-decoration:underline;text-underline-offset:3px}
@media(max-width:640px){.anb-nh h1{font-size:38px}.anb-nh-hero .intro{font-size:17px}.anb-nh-grid{grid-template-columns:1fr}.anb-nh-card h2{font-size:25px}}
`

export default function NeedHelpPage() {
  return (
    <>
      <SiteHeader />
      <style>{needHelpCss}</style>
      <div className="anb-nh">
        <main id="main-content">
          <div className="anb-nh-hero">
            <div className="anb-nh-wrap">
              <nav aria-label="Breadcrumb" className="anb-nh-crumb">
                <Link href="/">Home</Link> &gt; <span aria-current="page">Need Help</span>
              </nav>
              <p className="anb-nh-pill">Need Help • You are not alone</p>
              <h1>You are not alone.</h1>
              <p className="intro">
                Reach out to the church, or contact a trusted local resource below.
              </p>
              <div className="anb-nh-rule" aria-hidden="true" />
              <div className="anb-nh-chips">
                <span className="anb-nh-chip">Reply within 2 business days</span>
                <span className="anb-nh-chip">No bill-payment help</span>
                <span className="anb-nh-chip">NC 211 for utilities</span>
              </div>
            </div>
          </div>
          <div className="anb-nh-wrap anb-nh-main">
            <section aria-label="Emergency help" className="anb-nh-crisis">
              <h2>Need help right now?</h2>
              <p>
                <strong>Emergency:</strong>{' '}
                <a className="under" href="tel:911">
                  Call 911
                </a>
              </p>
              <p>
                <strong>Emotional crisis:</strong>{' '}
                <a className="under" href="tel:988">
                  Call or text 988
                </a>
              </p>
              <p>
                <strong>Local help, including utilities:</strong>{' '}
                <a className="under" href="tel:211">
                  NC 211 (dial 2-1-1)
                </a>{' '}
                or{' '}
                <a className="under" href="tel:+18888921162">
                  1-888-892-1162
                </a>
              </p>
            </section>
            <div className="anb-nh-grid">
              <section aria-label="Food and local resources by city" className="anb-nh-card">
                <div className="anb-nh-label">Food &amp; Local Resources</div>
                <h2>Looking for food or local help near you?</h2>
                <p>
                  Pick your city — Greensboro, Winston-Salem, High Point or Stokesdale — and the
                  kind of help you need. These are local organizations you can call directly.
                </p>
                <Link className="anb-nh-btn" href="/community-resources/">
                  Food &amp; Local Resources →
                </Link>
                <p className="small">
                  We cannot promise aid from any listing. For utility or bill help, call NC 211
                  (dial 2-1-1). If you tell us what you need, we reply within 2 business days.
                </p>
              </section>
              <section aria-label="Request help from the church" className="anb-nh-card">
                <div className="anb-nh-label">Request Help From the Church</div>
                <h2>Tell us what you need</h2>
                <p>Use our request form, or contact the church directly.</p>
                <a
                  className="anb-nh-btn navy"
                  href={FORM_URL}
                  data-analytics-event="need_help_form"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open the Request Help Form →
                </a>
                <p className="anb-nh-contact">
                  Call <a href="tel:+13364023351">336-402-3351</a>
                  <br />
                  Email <a href="mailto:anbmins@gmail.com">anbmins@gmail.com</a>
                </p>
                <div className="anb-nh-note">
                  <p>
                    Canned food may be available at any time, but please contact us first so we can
                    arrange a pickup time. Other help depends on availability and donations, and we
                    cannot promise to pay bills. If we cannot meet a need directly, we will try to
                    connect you with a local resource that can.
                  </p>
                </div>
              </section>
            </div>
            <div className="anb-nh-footer">
              <p>
                <strong>Please note:</strong> A New Beginning does not offer utility or bill-payment
                help. We cannot pay electric, gas, water, rent, or other bills. For help with
                utilities or bills, call <a href="tel:211">NC 211 (dial 2-1-1)</a>.
              </p>
              <p>
                Quick Links: <Link href="/">Home</Link> ·{' '}
                <Link href="/help-and-hope/">Help &amp; Hope</Link> ·{' '}
                <Link href="/community-resources/">Community Resources</Link> ·{' '}
                <Link href="/need-help/">Need Help</Link>
              </p>
            </div>
          </div>
        </main>
      </div>
    </>
  )
}
