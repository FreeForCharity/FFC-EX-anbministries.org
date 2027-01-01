'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'
import { assetPath } from '@/lib/assetPath'

// Mirrors the standard header injected from content.ts / ChurchSite.tsx on the
// hash-routed pages, so standalone routes (e.g. /need-help/) keep the same
// menu bar. Subtitle, logo, links, and quick-contact destinations are copied
// verbatim from that header (Stokesdale, NC). Menu/Give min-height:48px
// matches the ChurchSite.tsx accessibilityCss .btn rule so the header height
// cannot drift from Home/Plan Your Visit.
const navLinks = [
  { label: 'Visit', href: '/visit/' },
  { label: 'Watch', href: '/watch/' },
  { label: 'Listen', href: '/listen/' },
  { label: 'Devotionals', href: '/#/devotionals' },
  { label: 'Kids & Families', href: '/kids-faith/' },
  { label: 'Help & Hope', href: '/help-and-hope/' },
  { label: 'About', href: '/#/our-story' },
]

const directionsUrl =
  'https://www.google.com/maps/dir/?api=1&destination=9259+US-158%2C+Stokesdale%2C+NC+27357'

const headerCss = `
.anb-site-nav,.anb-site-quick-bar{font-family:"Public Sans",system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;box-sizing:border-box}
.anb-site-nav *,.anb-site-quick-bar *{box-sizing:border-box}
.anb-site-nav{position:sticky;top:0;z-index:50;background:rgba(255,255,255,.96);backdrop-filter:blur(10px);border-bottom:1px solid #DCE8F2;color:#102A43}
.anb-site-wrap{max-width:1120px;margin:0 auto;padding:0 18px}
.anb-site-nav-in{display:flex;align-items:center;gap:14px;padding-top:10px;padding-bottom:10px;min-height:var(--anb-header-height,68px)}
.anb-site-logo{display:flex;align-items:center;gap:11px;text-decoration:none;color:inherit;min-width:0}
.anb-site-logo-mark{width:46px;height:46px;border-radius:10px;object-fit:cover;flex:0 0 auto;box-shadow:0 6px 16px rgba(0,163,232,.35);border:1px solid #DCE8F2}
.anb-site-logo b{font-size:15px;line-height:1.1;display:block}
.anb-site-logo small{font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:#526A82;font-weight:700}
.anb-site-nav-links{display:flex;gap:4px;margin-left:auto;align-items:center;flex-wrap:wrap;justify-content:flex-end}
.anb-site-nav-links a{text-decoration:none;color:inherit;font-weight:700;font-size:13px;padding:10px 7px;border-radius:999px;min-height:48px;display:inline-flex;align-items:center;white-space:nowrap}
.anb-site-nav-links a:hover{background:#E6F4FD;color:#004A82}
.anb-site-menu-btn{display:none;margin-left:auto;border:1px solid #DCE8F2;background:#FFFFFF;color:inherit;border-radius:999px;padding:10px 16px;font-family:inherit;font-weight:800;font-size:14px;min-height:48px;cursor:pointer;align-items:center;justify-content:center;gap:8px;text-align:center}
.anb-site-nav-links a.anb-site-mobile-give-link{display:none !important}
.anb-site-btn-give{display:inline-flex;align-items:center;justify-content:center;gap:8px;text-decoration:none;font-weight:800;border-radius:999px;padding:10px 16px;min-height:48px;border:1px solid transparent;cursor:pointer;font-size:14px;text-align:center;background:linear-gradient(135deg,#0077B6,#004A82);color:#FFFFFF;box-shadow:0 8px 20px rgba(0,119,182,.28);flex:0 0 auto}
.anb-site-nav a:focus-visible,.anb-site-nav button:focus-visible,.anb-site-quick-bar a:focus-visible{outline:3px solid #00A3E8;outline-offset:2px}
.anb-site-quick-bar{position:fixed;left:0;right:0;bottom:0;z-index:40;display:grid;grid-template-columns:repeat(4,1fr);gap:.4rem;padding:.4rem max(.4rem,env(safe-area-inset-left)) calc(.4rem + env(safe-area-inset-bottom));box-shadow:0 -4px 20px rgba(0,0,0,.35);background:#111827}
.anb-site-quick-bar a{min-height:44px;display:inline-flex;align-items:center;justify-content:center;padding:.5rem .25rem;border-radius:.5rem;font-weight:700;font-size:.9rem;line-height:1.2;text-decoration:none;background:#FFFFFF;color:#111827;text-align:center}
.anb-site-quick-bar a:first-child{background:#EFE3AF}
@media (prefers-color-scheme:dark){
.anb-site-nav{background:rgba(11,30,51,.96);border-bottom-color:#1E3D5A;color:#FFFFFF}
.anb-site-logo,.anb-site-logo b{color:#FFFFFF}
.anb-site-logo small{color:#DCEEFF}
.anb-site-logo-mark{border-color:#1E3D5A}
.anb-site-nav-links a:hover{background:#14365E;color:#FFFFFF}
.anb-site-menu-btn{background:#0F2A47;border-color:#1E3D5A}
}
@media (max-width:860px){
.anb-site-nav .anb-site-wrap{padding-left:16px;padding-right:16px}
.anb-site-nav-in{gap:8px}
.anb-site-logo{flex:1;gap:9px}
.anb-site-logo > span{min-width:0}
.anb-site-logo-mark{width:40px;height:40px}
.anb-site-menu-btn{display:inline-flex;flex:0 0 auto;margin-left:0;padding:10px 13px;font-size:14px}
.anb-site-btn-give{flex:0 0 auto;padding:10px 16px;min-height:48px;font-size:14px}
.anb-site-nav-links{display:none;position:absolute;top:100%;left:20px;right:20px;flex-direction:column;align-items:stretch;background:#FFFFFF;border:1px solid #DCE8F2;border-radius:16px;padding:10px;box-shadow:0 18px 40px rgba(16,42,67,.18);z-index:60}
.anb-site-nav-links.anb-site-nav-links-open{display:flex}
.anb-site-nav-links a{padding:10px 9px;font-size:13.5px;justify-content:center}
.anb-site-nav-links a.anb-site-mobile-give-link{display:inline-flex !important;justify-content:center;background:linear-gradient(135deg,#0077B6,#004A82);color:#FFFFFF;margin-top:6px}
}
@media (max-width:860px) and (prefers-color-scheme:dark){
.anb-site-nav-links{background:#0F2A47;border-color:#1E3D5A}
}
@media (max-width:480px){
.anb-site-nav-in{gap:6px}
.anb-site-logo-mark{width:36px;height:36px}
.anb-site-logo b{font-size:13.5px}
.anb-site-logo small{font-size:9.5px;letter-spacing:.05em}
.anb-site-logo-loc{display:none}
.anb-site-menu-btn{padding:9px 11px !important}
.anb-site-btn-give{padding:9px 13px !important}
}
`

export default function SiteHeader() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    // Keep page content (including the footer) clear of the fixed
    // quick-contact bar, matching ChurchSite.tsx.
    const previousPaddingBottom = document.body.style.paddingBottom
    document.body.style.paddingBottom = '72px'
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
          <a className="anb-site-logo" href={assetPath('/')} aria-label="A New Beginning home">
            <Image
              className="anb-site-logo-mark"
              src={assetPath('/church-assets/anb-icon-square.jpg')}
              alt="A New Beginning Triad Church of Faith logo"
              width={46}
              height={46}
              priority
            />
            <span>
              <b>A New Beginning</b>
              <small>
                Triad Church of Faith
                <span className="anb-site-logo-loc"> &bull; Stokesdale, NC</span>
              </small>
            </span>
          </a>
          <button
            type="button"
            className="anb-site-menu-btn"
            aria-label="Menu"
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
              <a key={link.href} href={assetPath(link.href)} onClick={closeMenu}>
                {link.label}
              </a>
            ))}
            <a
              className="anb-site-mobile-give-link"
              href={assetPath('/#/give')}
              onClick={closeMenu}
            >
              Give
            </a>
          </nav>
          <a className="anb-site-btn-give" href={assetPath('/#/give')}>
            Give
          </a>
        </div>
      </header>
      <nav className="anb-site-quick-bar" aria-label="Quick contact">
        <a
          href="tel:+13364023351"
          data-analytics-event="call_click"
          aria-label="Call A New Beginning at 336-402-3351"
        >
          Call
        </a>
        <a
          href="sms:+13364023351"
          data-analytics-event="message_click"
          aria-label="Text A New Beginning at 336-402-3351"
        >
          Text
        </a>
        <a
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-analytics-event="directions_click"
          aria-label="Directions to 9259 US-158 on Google Maps"
        >
          Directions
        </a>
        <a href={assetPath('/need-help/')} data-analytics-event="need_help_form">
          Need Help
        </a>
      </nav>
    </>
  )
}
