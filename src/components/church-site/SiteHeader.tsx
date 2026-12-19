'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'
import { assetPath } from '@/lib/assetPath'

// Mirrors the standard header injected from content.ts / ChurchSite.tsx on the
// hash-routed pages, so standalone routes (e.g. /need-help/) keep the same
// menu bar. Subtitle, logo, links, and quick-contact destinations are copied
// verbatim from that header (Stokesdale, NC).
const navLinks = [
  { label: 'Need Help', href: '/need-help/' },
  { label: 'Home', href: '/' },
  { label: 'Visit', href: '/#/plan-your-visit' },
  { label: 'Beliefs', href: '/#/what-we-believe' },
  { label: 'Events', href: '/#/whats-coming-up' },
  { label: 'Devotionals', href: '/#/devotionals' },
  { label: 'Kids & Families', href: '/#/kids' },
  { label: 'Transcripts', href: '/#/transcripts' },
  { label: 'Our Story', href: '/#/our-story' },
]

const directionsUrl =
  'https://www.google.com/maps/dir/?api=1&destination=9259+US-158%2C+Stokesdale%2C+NC+27357'

const headerCss = `
@import url('https://fonts.googleapis.com/css2?family=Public+Sans:wght@400;500;600;700;800&display=swap');
.anb-site-nav,.anb-site-quick-bar{font-family:"Public Sans",system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;box-sizing:border-box}
.anb-site-nav *,.anb-site-quick-bar *{box-sizing:border-box}
.anb-site-nav{position:sticky;top:0;z-index:50;background:rgba(255,255,255,.96);backdrop-filter:blur(10px);border-bottom:1px solid #DCE8F2;color:#102A43}
.anb-site-wrap{max-width:1120px;margin:0 auto;padding:0 18px}
.anb-site-nav-in{display:flex;align-items:center;gap:14px;padding-top:10px;padding-bottom:10px}
.anb-site-logo{display:flex;align-items:center;gap:11px;text-decoration:none;color:inherit;min-width:0}
.anb-site-logo-mark{width:46px;height:46px;border-radius:10px;object-fit:cover;flex:0 0 auto;box-shadow:0 6px 16px rgba(0,163,232,.35);border:1px solid #DCE8F2}
.anb-site-logo b{font-size:15px;line-height:1.1;display:block}
.anb-site-logo small{font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:#526A82;font-weight:700}
.anb-site-nav-links{display:flex;gap:4px;margin-left:auto;align-items:center;flex-wrap:wrap;justify-content:flex-end}
.anb-site-nav-links a{text-decoration:none;color:inherit;font-weight:700;font-size:13.5px;padding:10px 9px;border-radius:999px;min-height:44px;display:inline-flex;align-items:center;white-space:nowrap}
.anb-site-nav-links a:hover{background:#E6F4FD;color:#004A82}
.anb-site-menu-btn{display:none;border:1px solid #DCE8F2;background:#FFFFFF;color:inherit;border-radius:999px;padding:10px 14px;font-family:inherit;font-weight:800;font-size:15px;min-height:44px;cursor:pointer;align-items:center;gap:6px}
.anb-site-mobile-give-link{display:none}
.anb-site-btn-give{display:inline-flex;align-items:center;justify-content:center;gap:8px;text-decoration:none;font-weight:800;border-radius:999px;padding:13px 20px;min-height:50px;border:1px solid transparent;cursor:pointer;font-size:15px;text-align:center;background:linear-gradient(135deg,#0077B6,#004A82);color:#FFFFFF;box-shadow:0 8px 20px rgba(0,119,182,.28);flex:0 0 auto}
.anb-site-nav a:focus-visible,.anb-site-nav button:focus-visible,.anb-site-quick-bar a:focus-visible{outline:3px solid #00A3E8;outline-offset:2px}
.anb-site-quick-bar{position:fixed;left:0;right:0;bottom:0;z-index:9999;display:grid;grid-template-columns:repeat(4,1fr);background:#102A43;color:#FFFFFF;border-top:1px solid #DCE8F2;box-shadow:0 -8px 24px rgba(16,42,67,.18)}
.anb-site-quick-bar a{color:inherit;text-decoration:none;display:flex;align-items:center;justify-content:center;gap:6px;padding:12px 6px;font-weight:800;font-size:14px;min-height:52px;text-align:center}
.anb-site-quick-bar a + a{border-left:1px solid rgba(255,255,255,.18)}
.anb-site-quick-bar a.anb-site-quick-call{background:#EFE3AF;color:#102A43}
:root[data-theme='dark'] .anb-site-nav{background:rgba(11,30,51,.96);border-bottom-color:#1E3D5A;color:#EFF6FD}
:root[data-theme='dark'] .anb-site-logo small{color:#A8BED3}
:root[data-theme='dark'] .anb-site-logo-mark{border-color:#1E3D5A}
:root[data-theme='dark'] .anb-site-nav-links a:hover{background:#14365E;color:#FFFFFF}
:root[data-theme='dark'] .anb-site-menu-btn{background:#0F2A47;border-color:#1E3D5A}
:root[data-theme='dark'] .anb-site-quick-bar{background:#EFF6FD;color:#0B1E33;border-top-color:#1E3D5A}
:root[data-theme='dark'] .anb-site-quick-bar a + a{border-left-color:rgba(11,30,51,.18)}
@media (max-width:860px){
.anb-site-menu-btn{display:inline-flex;margin-left:auto}
.anb-site-nav-links{display:none;position:absolute;top:66px;left:12px;right:12px;flex-direction:column;align-items:stretch;background:#FFFFFF;border:1px solid #DCE8F2;border-radius:16px;padding:10px;box-shadow:0 18px 40px rgba(16,42,67,.18);z-index:60}
.anb-site-nav-links.anb-site-nav-links-open{display:flex}
.anb-site-nav-links a{padding:12px 14px;font-size:15px}
.anb-site-nav-links a.anb-site-mobile-give-link{display:flex;justify-content:center;background:linear-gradient(135deg,#0077B6,#004A82);color:#FFFFFF;margin-top:6px}
:root[data-theme='dark'] .anb-site-nav-links{background:#0F2A47;border-color:#1E3D5A}
.anb-site-btn-give{padding:10px 16px;min-height:44px}
.anb-site-logo small{display:none}
.anb-site-logo b{font-size:14px}
.anb-site-logo-mark{width:40px;height:40px}
}
@media (max-width:480px){
.anb-site-wrap{padding:0 12px}
.anb-site-nav-in{gap:8px}
.anb-site-logo b{font-size:13px}
.anb-site-menu-btn{padding:8px 10px}
.anb-site-btn-give{padding:8px 12px;font-size:14px}
}
`

export default function SiteHeader() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    // Keep page content (including the footer) clear of the fixed
    // quick-contact bar, matching ChurchSite.tsx.
    const previousPaddingBottom = document.body.style.paddingBottom
    document.body.style.paddingBottom = '84px'
    return () => {
      document.body.style.paddingBottom = previousPaddingBottom
    }
  }, [])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open])

  const closeMenu = () => setOpen(false)

  return (
    <>
      <style>{headerCss}</style>
      <header className="anb-site-nav">
        <div className="anb-site-wrap anb-site-nav-in">
          <a className="anb-site-logo" href="/" aria-label="A New Beginning home">
            <Image
              className="anb-site-logo-mark"
              src={assetPath('/church-assets/anb-icon-square.jpg')}
              alt=""
              width={46}
              height={46}
              priority
            />
            <span>
              <b>A New Beginning</b>
              <small>Triad Church of Faith &bull; Stokesdale, NC</small>
            </span>
          </a>
          <button
            type="button"
            className="anb-site-menu-btn"
            aria-expanded={open}
            aria-controls="anb-site-nav-links"
            onClick={() => setOpen((value) => !value)}
          >
            {'\u2630'} Menu
          </button>
          <nav
            id="anb-site-nav-links"
            aria-label="Main"
            className={`anb-site-nav-links${open ? ' anb-site-nav-links-open' : ''}`}
          >
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} onClick={closeMenu}>
                {link.label}
              </a>
            ))}
            <a className="anb-site-mobile-give-link" href="/#/give" onClick={closeMenu}>
              Give
            </a>
          </nav>
          <a className="anb-site-btn-give" href="/#/give">
            Give
          </a>
        </div>
      </header>
      <nav className="anb-site-quick-bar" aria-label="Quick contact">
        <a
          className="anb-site-quick-call"
          href="tel:+13364023351"
          aria-label="Call the church at (336) 402-3351"
        >
          {'\uD83D\uDCDE'} Call
        </a>
        <a href="sms:+13364023351" aria-label="Text the church at (336) 402-3351">
          {'\uD83D\uDCAC'} Text
        </a>
        <a
          href={directionsUrl}
          target="_blank"
          rel="noreferrer"
          aria-label="Directions to 9259 US-158, Stokesdale, NC 27357"
        >
          {'\uD83D\uDCCD'} Directions
        </a>
        <a href="/need-help/" aria-label="Need help? Get assistance">
          {'\u2764\uFE0F'} Need Help
        </a>
      </nav>
    </>
  )
}
