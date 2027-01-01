// Beginning Steps standard frame (Justin Jan 1, 2027: inset card/logo
// plaque was not the standard). Full-width Watch/Listen fading-gradient
// hero, breadcrumb, chips/buttons, white below gold rule, Steps 1-5 cards.
// Approved wording unchanged. Exact clip MwMpS_XvNiU tap-to-play; no autoplay.
import Link from 'next/link'
import SiteHeader from '@/components/church-site/SiteHeader'
import BeginningStepsVideo from './BeginningStepsVideo'
import { pageMetadata } from '@/lib/pageMetadata'

export const metadata = pageMetadata({
  title: 'Beginning Steps of Faith',
  description:
    'Just beginning to believe, or coming back to God? Plain first steps from Pastors James & Lorraine Frazier, Stokesdale, NC.',
  path: '/beginning-steps',
})

const stepsCss = `
.anb-steps{background:var(--anb-page-bg);color:#16233f;line-height:1.65}
.anb-steps-wrap{max-width:980px;margin:0 auto;padding:0 18px}
.anb-steps-main{padding-top:22px;padding-bottom:90px}
.anb-steps-hero::after{content:"";position:absolute;left:0;right:0;bottom:0;height:6px;background:var(--anb-hero-gold-rule)}
.anb-steps-crumb{font-size:15px;font-weight:700;color:#dceeff;margin:0;text-shadow:0 1px 10px rgba(0,47,82,.65)}
.anb-steps-crumb a{color:#fff;font-weight:800;text-decoration:underline;text-underline-offset:3px}
.anb-steps-chips{display:flex;flex-wrap:wrap;gap:9px;margin-top:16px}
.anb-steps-chip{background:#fff;color:#16233f;border:2px solid #004a82;border-radius:999px;padding:9px 14px;font-size:14px;font-weight:800}
.anb-steps-hero{background:var(--anb-hero-gradient);color:#fff;position:relative;padding:20px 0 26px}
.anb-steps-hero .anb-steps-eyebrow{display:inline-block;background:#16233f;color:#efe3af;padding:7px 13px;border-radius:999px;letter-spacing:.08em;font-weight:800;font-size:12px;margin:16px 0 0;text-transform:uppercase}
.anb-steps h1{font-size:46px;line-height:1.05;margin:8px 0 10px}
.anb-steps-rule{width:92px;height:4px;background:#e8c594;border-radius:99px;margin:18px 0}
.anb-steps-hero p{font-size:20px;max-width:700px;margin:0 0 14px;color:#dceeff;text-shadow:0 1px 10px rgba(0,47,82,.65)}
.anb-steps-hero .pastors{font-weight:700;font-size:16px;letter-spacing:.04em}
.anb-steps-btn{display:inline-block;background:#004a82;color:#fff;text-decoration:none;font-weight:700;font-size:17px;padding:15px 24px;border-radius:999px;margin:8px 6px 0;min-height:52px}
.anb-steps-btn.cream{background:#fff7e6;color:#004a82;border:2px solid #e8c594}
.anb-steps-btn.gold{background:#e8c594;color:#16233f}
.anb-steps-grid{display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-top:22px}
.anb-steps-card{background:#fff;border-radius:22px;padding:26px;box-shadow:0 8px 28px rgba(0,74,130,.12);border-top:6px solid #0095d8}
.anb-steps-card.gold{border-top-color:#e8c594}
.anb-steps-card.wide{grid-column:1/-1;scroll-margin-top:130px}
.anb-steps-label{font-size:12px;letter-spacing:.16em;font-weight:800;color:#0077b6;text-transform:uppercase}
.anb-steps h2{font-size:30px;line-height:1.15;margin:6px 0 12px;color:#004a82}
.anb-steps p{font-size:19px;margin:0 0 15px}
.anb-steps .small{font-size:16px;color:#4b5872}
.anb-steps-verse{background:#fff7e6;border:2px solid #e8c594;border-radius:16px;padding:18px 20px;font-size:21px;margin:14px 0}
.anb-steps-prayer{background:#0095d8;color:#16233f;border-radius:16px;padding:20px 22px;font-size:20px;font-style:italic;margin:14px 0}
.anb-steps-callout{background:#e3f4fd;border-radius:16px;padding:16px 18px;font-size:18px}
.anb-steps-video{border-radius:18px;overflow:hidden;border:3px solid #004a82}
.anb-steps ul{font-size:19px;padding-left:22px;margin:0 0 8px}
.anb-steps li{margin-bottom:12px}
.anb-steps-times{display:flex;gap:14px;flex-wrap:wrap;margin:14px 0}
.anb-steps-time{flex:1;min-width:200px;background:#e3f4fd;border-radius:16px;padding:16px 18px;text-align:center}
.anb-steps-time b{color:#004a82;font-size:15px;letter-spacing:.08em;text-transform:uppercase}
.anb-steps-time span{display:block;font-size:26px;font-weight:700;color:#16233f}
.anb-steps-signoff{text-align:center;font-size:21px;margin-top:26px;color:#004a82}
@media(max-width:700px){.anb-steps-grid{grid-template-columns:1fr}.anb-steps h1{font-size:36px}.anb-steps-hero{padding:18px 0 24px}.anb-steps-hero p{font-size:18px}.anb-steps-rule{margin:14px 0}.anb-steps-card{padding:22px}.anb-steps p,.anb-steps ul{font-size:18px}.anb-steps-btn{display:inline-flex;align-items:center;justify-content:center;text-align:center;padding:13px 16px;font-size:16px}}
`

export default function BeginningStepsPage() {
  return (
    <>
      <SiteHeader />
      <style>{stepsCss}</style>
      <main id="main-content" className="anb-steps">
        <section className="anb-steps-hero">
          <div className="anb-steps-wrap">
            <nav aria-label="Breadcrumb" className="anb-steps-crumb">
              <Link href="/">Home</Link> &gt; <span aria-current="page">Beginning Steps</span>
            </nav>
            <p className="anb-steps-eyebrow">Beginning Steps of Faith</p>
            <h1>
              New to faith?
              <br />
              You don’t have to carry it alone.
            </h1>
            <div className="anb-steps-rule" aria-hidden="true" />
            <p>
              If you are just beginning to believe, or coming back to God after a long time, you are
              in the right place. In other words, you don’t have to have it all together to start.
              You just have to start.
            </p>
            <p>
              <strong>Start with Step 1. The rest is here when you are ready.</strong>
            </p>
            <div className="anb-steps-chips">
              <span className="anb-steps-chip">Start with Step 1</span>
              <span className="anb-steps-chip">Pastors James &amp; Lorraine Frazier</span>
              <span className="anb-steps-chip">Stokesdale, NC</span>
            </div>
            <a className="anb-steps-btn cream" href="#step1">
              How to Receive Jesus ↓
            </a>
            <Link
              className="anb-steps-btn gold"
              href="/need-help/"
              data-analytics-event="message_click"
            >
              Message Us
            </Link>
          </div>
        </section>

        <div className="anb-steps-wrap anb-steps-main">
          <div className="anb-steps-grid">
            <section className="anb-steps-card wide" id="step1">
              <div className="anb-steps-label">Step 1</div>
              <h2>Believe and Receive</h2>
              <div className="anb-steps-verse">
                “That if thou shalt confess with thy mouth the Lord Jesus, and shalt believe in
                thine heart that God hath raised him from the dead, thou shalt be saved.”
                <br />
                <strong>— Romans 10:9 (KJV)</strong>
              </div>
              <p>
                In other words, believing in your heart and saying it with your mouth is where new
                life begins. Watch Pastor Frazier explain it in plain words — about one minute:
              </p>
              <div className="anb-steps-video">
                <BeginningStepsVideo />
              </div>
              <p className="small" style={{ marginTop: 10 }}>
                Tap to play. Nothing plays until you tap.{' '}
                <a href="https://www.youtube.com/watch?v=vVSnNwK9XoQ">
                  Watch the full teaching, “Bless The Lord”
                </a>
              </p>
              <p>If you are ready, you can pray a simple prayer like this, right where you are:</p>
              <div className="anb-steps-prayer">
                “Lord Jesus, I believe You died for me and rose again. I ask You to forgive my sins
                and come into my heart. I receive You as my Lord and Savior. Help me to walk by
                faith and not by sight. Amen.”
              </div>
              <div className="anb-steps-callout">
                If you prayed that prayer, we would love to hear from you — not to pressure you,
                just to rejoice with you and help you take the next step.
              </div>
              <Link
                className="anb-steps-btn"
                href="/need-help/"
                data-analytics-event="message_click"
              >
                Message Us
              </Link>
              <a className="anb-steps-btn cream" href="tel:+13364023351">
                Call 336-402-3351
              </a>
            </section>

            <section className="anb-steps-card">
              <div className="anb-steps-label">Step 2</div>
              <h2>Talk to God Every Day</h2>
              <p>
                Prayer is simply talking to God and listening for His voice. Tell Him what you need.
                Thank Him for what He has done. Ask Him for strength for today.
              </p>
              <p>
                Pastor Frazier would tell you, don’t wait until you feel like praying — pray, and
                watch what God does. We seek to rely on the Holy Spirit to help us pray, even when
                we don’t have the words.
              </p>
              <div className="anb-steps-callout">
                <strong>Tuesdays 11 a.m.</strong> — prayer and teaching. We also pray Mon–Sat 8:30
                a.m., sometimes by phone — call or message us for that morning’s details.
              </div>
              <Link className="anb-steps-btn" href="/visit/">
                Plan Your Visit
              </Link>
            </section>

            <section className="anb-steps-card gold">
              <div className="anb-steps-label">Step 3</div>
              <h2>Feed Your Faith</h2>
              <p>Faith grows when you feed it. A little every day goes a long way:</p>
              <ul>
                <li>
                  <strong>Daily devotionals, Mon–Sat</strong> — a short Scripture, a word from the
                  week’s teaching, and a prayer.
                </li>
                <li>
                  <strong>Watch the weekly teaching</strong> — new teaching every week.
                </li>
                <li>
                  <strong>Listen anytime</strong> — the teaching podcast, for your drive or quiet
                  time.
                </li>
              </ul>
              <Link className="anb-steps-btn" href="/devotionals/">
                Read Today’s Devotional
              </Link>
              <Link className="anb-steps-btn cream" href="/watch/">
                Watch
              </Link>
              <Link className="anb-steps-btn cream" href="/listen/">
                Listen
              </Link>
            </section>

            <section className="anb-steps-card gold">
              <div className="anb-steps-label">Step 4</div>
              <h2>Walk by Faith, Not by Sight</h2>
              <div className="anb-steps-verse">
                “For we walk by faith, not by sight.”
                <br />
                <strong>— 2 Corinthians 5:7 (KJV)</strong>
              </div>
              <p>
                In other words, we trust what God has said even when we cannot yet see how it will
                work out. Some days that is easy. Some days it is a fight.
              </p>
              <p>
                Pastor Lorraine reminds us: praise Him in the middle of it, before anything changes.
                If you’re breathing, you have a reason to praise Him. Don’t give up.
              </p>
            </section>

            <section className="anb-steps-card">
              <div className="anb-steps-label">Step 5</div>
              <h2>Don’t Walk Alone</h2>
              <p>
                God never meant for you to do this by yourself. Come and be part of a church family
                that will pray with you and encourage you.
              </p>
              <div className="anb-steps-times">
                <div className="anb-steps-time">
                  <b>Sunday Service</b>
                  <span>10:45 a.m.</span>
                </div>
                <div className="anb-steps-time">
                  <b>Tuesday Prayer &amp; Teaching</b>
                  <span>11:00 a.m.</span>
                </div>
              </div>
              <p className="small">
                A New Beginning Triad Church of Faith
                <br />
                9259 US-158, Stokesdale, NC 27357
              </p>
              <Link className="anb-steps-btn" href="/visit/">
                Plan Your Visit
              </Link>
              <Link className="anb-steps-btn cream" href="/help-and-hope/">
                Request Prayer
              </Link>
            </section>
          </div>

          <p className="anb-steps-signoff">
            Whatever step you are on today, keep going. We are praying for you.
            <br />
            <strong>Be blessed, Pastors James &amp; Lorraine Frazier</strong>
          </p>
        </div>
      </main>
    </>
  )
}
