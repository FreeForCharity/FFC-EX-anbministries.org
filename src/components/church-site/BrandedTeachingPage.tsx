'use client'

import { useState, type ReactNode } from 'react'
import { assetPath } from '@/lib/assetPath'

// Shared branding for the standalone Watch and Listen pages, matching the
// rest of anbministries.org (navy/blue gradient hero with a gold rule,
// Public Sans, cream accents, pill buttons, white cards) instead of the
// plain serif text those pages shipped with. Tokens mirror content.ts:
// --blue #00A3E8, --blue-mid #0077B6, --blue-deep #004A82,
// --blue-dark #002F52, --cream #EFE3AF, --ink #102A43, --line #DCE8F2.
const teachingPageCss = `
.anb-tp{font-family:"Public Sans",system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;background:var(--anb-page-bg,#fff);color:#102A43;line-height:1.6}
.anb-tp *{box-sizing:border-box}
.anb-tp-hero{background:linear-gradient(135deg,#00A3E8 0%,#0077B6 30%,#004A82 72%,#00365E 100%);color:#FFFFFF;position:relative}
.anb-tp-hero::after{content:"";position:absolute;left:0;right:0;bottom:0;height:6px;background:linear-gradient(90deg,#EFE3AF,#F5C045,#EFE3AF)}
.anb-tp-wrap{max-width:1120px;margin:0 auto;padding:0 18px}
.anb-tp-wrap.anb-tp-hero-in{padding-top:2.75rem;padding-bottom:3rem}
.anb-tp-kicker{font-size:12px;letter-spacing:.12em;text-transform:uppercase;font-weight:800;color:#EFE3AF;margin:0 0 8px}
.anb-tp-hero h1{font-size:clamp(38px,6vw,58px);line-height:1.05;margin:0 0 12px;color:#FFFFFF}
.anb-tp-lead{color:#DCEEFF;font-size:17px;max-width:720px;margin:0 0 20px}
.anb-tp-chips{display:flex;flex-wrap:wrap;gap:6px 18px;background:rgba(0,47,82,.55);border-left:4px solid #e8c594;border-radius:12px;padding:12px 16px}
.anb-tp-chip{font-weight:700;font-size:15px;color:#FFFFFF;text-shadow:0 1px 2px rgba(0,47,82,.95),0 0 14px rgba(0,47,82,.85)}
.anb-tp-wrap.anb-tp-main{padding-top:2rem;padding-bottom:4rem}
.anb-tp-card{background:#FFFFFF;border:1px solid #DCE8F2;border-top:6px solid #EFE3AF;border-radius:20px;box-shadow:0 10px 30px rgba(0,74,130,.12);padding:1.5rem;margin:0 0 1.5rem}
.anb-tp-card .anb-tp-kicker{color:#0077B6}
.anb-tp-card h2{font-size:clamp(26px,4vw,36px);line-height:1.15;color:#0B2A4A;margin:0 0 8px}
.anb-tp-meta{color:#526A82;font-weight:700;margin:0 0 16px}
.anb-tp-card p{color:#243B53}
.anb-tp-actions{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:12px;margin-top:18px}
.anb-tp-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:52px;padding:13px 20px;border-radius:999px;border:2px solid transparent;font-weight:800;font-size:15px;text-align:center;text-decoration:none}
.anb-tp-btn-blue{background:linear-gradient(135deg,#0077B6,#004A82);color:#FFFFFF;box-shadow:0 8px 20px rgba(0,119,182,.28)}
.anb-tp-btn-cream{background:#EFE3AF;color:#2B1E08;border-color:#8A6A2A}
.anb-tp-btn-outline{background:#FFFFFF;color:#004A82;border-color:#004A82}
.anb-tp-btn:hover{text-decoration:underline;text-underline-offset:3px}
.anb-tp a:focus-visible,.anb-tp button:focus-visible{outline:3px solid #F5C045;outline-offset:3px}
.anb-tp-hero .anb-tp-kicker{display:inline-block;background:#002F52;padding:4px 12px;border-radius:999px}
.anb-tp .anb-tp-play:focus-visible{outline-offset:-3px}
.anb-tp-video{position:relative;aspect-ratio:16/9;width:100%;max-width:760px;margin:0 auto;border-radius:16px;overflow:hidden;background:#002F52}
.anb-tp-video img,.anb-tp-video iframe{width:100%;height:100%;display:block;border:0;object-fit:cover;object-position:center 25%}
.anb-tp-play{position:absolute;inset:0;width:100%;height:100%;border:0;background:rgba(0,47,82,.18);cursor:pointer;display:flex;align-items:center;justify-content:center}
.anb-tp-play span{display:inline-flex;align-items:center;justify-content:center;width:76px;height:76px;border-radius:999px;background:linear-gradient(135deg,#0077B6,#004A82);color:#FFFFFF;font-size:30px;box-shadow:0 12px 30px rgba(0,47,82,.45);border:3px solid #EFE3AF}
@media (max-width:560px){.anb-tp-wrap{padding:0 16px}.anb-tp-card{padding:1.1rem}.anb-tp-actions{grid-template-columns:1fr}}
`

export function TeachingHero({
  kicker,
  title,
  lead,
  children,
}: {
  kicker: string
  title: string
  lead: string
  children?: ReactNode
}) {
  return (
    <>
      <style>{teachingPageCss}</style>
      <section className="anb-tp-hero">
        <div className="anb-tp-wrap anb-tp-hero-in">
          <p className="anb-tp-kicker">{kicker}</p>
          <h1>{title}</h1>
          <p className="anb-tp-lead">{lead}</p>
          {children}
        </div>
      </section>
    </>
  )
}

export function ServiceChips() {
  return (
    <div className="anb-tp-chips" aria-label="Service times">
      <span className="anb-tp-chip">☀️ Sundays 10:45 a.m.</span>
      <span className="anb-tp-chip">Tuesdays 11:00 a.m.</span>
      <span className="anb-tp-chip">Stokesdale, NC</span>
    </div>
  )
}

// Thumbnail first (with the same i.ytimg.com fallback to the pastors' photo
// the home page uses, so a blocked thumbnail never shows a broken icon);
// tapping play swaps in the youtube-nocookie embed, which is the only
// YouTube host the site CSP allows in a frame.
export function LatestTeachingVideo({
  videoId,
  title,
  thumbnailAlt,
}: {
  videoId: string
  title: string
  thumbnailAlt: string
}) {
  const fallback = assetPath('/church-assets/pastors.jpg')
  const [playing, setPlaying] = useState(false)
  const [thumbnail, setThumbnail] = useState(`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`)
  return (
    <div className="anb-tp-video">
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      ) : (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element -- external YouTube thumbnail with a local fallback, same pattern as the home page */}
          <img
            src={thumbnail}
            alt={thumbnailAlt}
            referrerPolicy="no-referrer"
            onError={() => {
              if (thumbnail !== fallback) setThumbnail(fallback)
            }}
          />
          <button
            type="button"
            className="anb-tp-play"
            data-analytics-event="video_play"
            data-video-id={videoId}
            data-video-title={title}
            aria-label={`Play ${title}`}
            onClick={() => setPlaying(true)}
          >
            <span aria-hidden="true">▶</span>
          </button>
        </>
      )}
    </div>
  )
}

export function VisitNextStep() {
  return (
    <section className="anb-tp-card" aria-label="Join us in person">
      <p className="anb-tp-kicker">New Here?</p>
      <h2>Join Us in Person</h2>
      <p>
        We would love to meet you. Sunday service begins at 10:45 a.m. and Tuesday teaching at 11:00
        a.m. in Stokesdale — come as you are, and bring the family.
      </p>
      <div className="anb-tp-actions">
        <a className="anb-tp-btn anb-tp-btn-blue" href={assetPath('/visit/')}>
          Plan Your Visit →
        </a>
        <a className="anb-tp-btn anb-tp-btn-outline" href="tel:+13364023351">
          📞 Call 336-402-3351
        </a>
      </div>
    </section>
  )
}
