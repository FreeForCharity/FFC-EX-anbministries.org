// Why We Give standard (Justin approved moving forward with the same
// standard Dec 31, 2026): standard fading-gradient hero, Home > Why We
// Give breadcrumb, plain giving wording with no pressure. Giving action
// -> /give (Zeffy first, 17% Other/$0 notice there). Linked from
// Give/footer, NOT from Beginning Steps Step 1.
import Link from 'next/link'
import SiteHeader from '@/components/church-site/SiteHeader'
import { pageMetadata } from '@/lib/pageMetadata'

export const metadata = pageMetadata({
  title: 'Why We Give',
  description:
    'Biblical giving in plain words, with no pressure — Pastors James & Lorraine Frazier.',
  path: '/why-we-give',
})

const whyCss = `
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

export default function WhyWeGivePage() {
  return (
    <>
      <SiteHeader />
      <style>{whyCss}</style>
      <div className="anb-std">
        <main id="main-content">
          <div className="anb-std-hero">
            <div className="anb-std-wrap">
              <nav aria-label="Breadcrumb" className="anb-std-crumb">
                <Link href="/">Home</Link> &gt; <span aria-current="page">Why We Give</span>
              </nav>
              <p className="anb-std-pill">Why We Give • No Pressure</p>
              <h1>Why We Give</h1>
              <p className="intro">Giving is worship, not a bill. Nobody here will pressure you.</p>
              <div className="anb-std-rule" aria-hidden="true" />
              <div className="anb-std-chips">
                <span className="anb-std-chip">Pastors James &amp; Lorraine Frazier</span>
                <span className="anb-std-chip">Stokesdale, NC</span>
              </div>
            </div>
          </div>
          <div className="anb-std-wrap anb-std-main">
            <section aria-label="Why we give" className="anb-std-card">
              <div className="anb-std-label">In Plain Words</div>
              <h2>Giving is worship, not a bill</h2>
              <p>
                <strong>Pastors James &amp; Lorraine Frazier</strong>
              </p>
              <p>
                Giving is worship, not a bill. Nobody here will pressure you. If this ministry has
                blessed you and you want to sow into it, every way to give is on one page.
              </p>
              <Link className="anb-std-btn" href="/give/">
                Ways to give
              </Link>
              <p>
                Questions about giving? Email{' '}
                <a className="under" href="mailto:anbmins@gmail.com">
                  anbmins@gmail.com
                </a>{' '}
                or call{' '}
                <a className="under" href="tel:+13364023351" data-analytics-event="call_click">
                  336-402-3351
                </a>{' '}
                .
              </p>
            </section>
            <div className="anb-std-footer">
              <p>
                <strong>Be blessed.</strong> — Pastors James &amp; Lorraine Frazier
              </p>
              <p>
                Quick Links: <Link href="/">Home</Link> ·{' '}
                <Link href="/visit/">Plan Your Visit</Link>· <Link href="/watch/">Watch</Link> ·{' '}
                <Link href="/give/">Give</Link> ·<Link href="/need-help/">Need Help</Link>
              </p>
            </div>
          </div>
        </main>
      </div>
    </>
  )
}
