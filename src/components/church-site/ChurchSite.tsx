'use client'

import { useEffect, useRef } from 'react'
import { churchBody, churchScript, churchStyle } from './content'
import VisitPhotos from './VisitPhotos'
import { initDevotionalViewer } from '@/lib/devotionalViewer'
import { initImageLightbox } from '@/lib/imageLightbox'
import {
  currentDevotionalCards,
  currentDevotionalDays,
  currentDevotionalIntro,
} from './currentDevotionals'

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || ''

function withBase(text: string) {
  return text
    .split('__BASE__')
    .join(basePath)
    .split('href="assets/')
    .join(`href="${basePath}/church-assets/`)
    .split("href='assets/")
    .join(`href='${basePath}/church-assets/`)
}

const followLinks = [
  ['YouTube', 'https://www.youtube.com/@anbministries'],
  ['Facebook', 'https://www.facebook.com/profile.php?id=61575387248501'],
  ['TikTok', 'https://www.tiktok.com/@anbministries'],
  ['X', 'https://x.com/anbministries'],
  ['Spotify', 'https://open.spotify.com/show/4ukyY0CpcwB1Xx8NeRyAWh'],
] as const

const homeFollowRow =
  '<section class="anb-follow" aria-label="Follow A New Beginning online">' +
  '<div class="anb-follow-inner">' +
  '<p>Follow along for new teaching every week, daily devotionals, and clips — wherever you already spend time.</p>' +
  '<div class="anb-follow-pills">' +
  followLinks
    .map(
      ([label, href]) => `<a href="${href}" target="_blank" rel="noopener noreferrer">${label}</a>`
    )
    .join('') +
  '</div></div></section>'

// Justin approved this exact Salvation homepage card Dec 31, 2026: calm navy
// card after the welcome hero + follow row, directly above Latest Teaching.
// Welcome first, not a pushy banner. Exact wording/link from the approved
// preview; do not regenerate or reword without a new preview approval.
const salvationHomeCard =
  '<section aria-label="New to faith" style="background:var(--bg,#f4f8fb);padding:26px 0 6px">' +
  '<div class="wrap"><div style="background:linear-gradient(135deg,#002F52,#004A82);border-radius:22px;padding:28px 26px;color:#fff;box-shadow:0 18px 40px rgba(0,47,82,.22);display:flex;flex-wrap:wrap;align-items:center;gap:18px 28px">' +
  '<div style="flex:1 1 320px;min-width:min(100%,280px)">' +
  '<p style="margin:0 0 6px;font-size:12px;letter-spacing:.12em;text-transform:uppercase;font-weight:800;color:#E8C594">Beginning Steps</p>' +
  '<h2 style="margin:0 0 8px;color:#fff;font-size:clamp(28px,4vw,38px);line-height:1.15">New to faith?</h2>' +
  '<p style="margin:0;font-size:17px;line-height:1.55;color:#DCEFFB">How to receive Jesus, in plain words from Romans 10:9.</p>' +
  '</div>' +
  `<a href="${basePath}/beginning-steps/" style="display:inline-flex;align-items:center;justify-content:center;min-height:54px;padding:14px 24px;border-radius:999px;background:#F7E8D0;color:#002F52;font-weight:900;font-size:17px;text-decoration:none;white-space:nowrap">How to Receive Jesus →</a>` +
  '</div></div></section>'

// Past week (Dec 21–26): archive wording only. It must not read like the
// current week ("This week… New devotionals post… Follow along…") — Justin
// flagged that on Dec 30, 2026. Older archive weeks in content.ts already
// use this same "From the teaching …" form.
const pastDevotionalIntro = 'From the teaching “A Touch From The Lord” — Matthew 11:28–29.'

const devotionalCards = `
<article><img src="${basePath}/devotionals/mon_2026-12-21_page.png" alt="Monday, December 21 devotional page"><p>Monday, December 21</p><h3>Strength for the Race</h3><p><strong>Hebrews 12:2</strong> — “Looking unto Jesus the author and finisher of our faith; who for the joy that was set before him endured the cross.”</p><p>Pastor Lorraine said Sunday: Jesus is the author and finisher of our faith. When the race feels long this week, don't look at the distance — look at Him. He endured the cross for the joy set before Him, and He will carry you to the finish.</p><p><strong>Prayer:</strong> Lord Jesus, fix my eyes on You today and give me strength for the race. Amen.</p><p><strong>Question:</strong> What is pulling your eyes away from Jesus this week?</p></article>
<article><img src="${basePath}/devotionals/tue_2026-12-22_page.png" alt="Tuesday, December 22 devotional page"><p>Tuesday, December 22</p><h3>Wait on the Lord</h3><p><strong>Isaiah 40:31</strong> — “But they that wait upon the Lord shall renew their strength; they shall mount up with wings as eagles.”</p><p>Pastor Lorraine reminded us Sunday that waiting on the Lord is not wasted time. He renews strength in the waiting. If you're tired today, come to Him, wait on Him, and let Him lift you up.</p><p><strong>Prayer:</strong> Father, I wait on You today — renew my strength and help me not to faint. Amen.</p><p><strong>Question:</strong> Where do you need God to renew your strength today?</p></article>
<article><img src="${basePath}/devotionals/wed_2026-12-23_page.png" alt="Wednesday, December 23 devotional page"><p>Wednesday, December 23</p><h3>One Touch</h3><p><strong>Mark 5:28</strong> — “For she said, If I may touch but his clothes, I shall be whole.”</p><p>All she needed was one touch. Pastor Lorraine said Sunday that the woman with the issue of blood pressed through the crowd because she believed one touch from Jesus would make her whole. Press through today — He is still touching lives.</p><p><strong>Prayer:</strong> Lord Jesus, I reach for You today — touch my life and make me whole. Amen.</p><p><strong>Question:</strong> What are you trusting Jesus to make whole in your life today?</p></article>
<article><img src="${basePath}/devotionals/thu_2026-12-24_page.png" alt="Thursday, December 24 devotional page"><p>Thursday, December 24</p><h3>Don’t Get Tired of Doing Good</h3><p><strong>Galatians 6:9</strong> — “And let us not be weary in well doing: for in due season we shall reap, if we faint not.”</p><p>Christmas Eve can wear a person out — cooking, cleaning, and doing for everybody else. Pastor Lorraine said we must not get tired of doing good, and we must not give up. Come to Him first, then do the rest, and trust Him for the harvest in due season.</p><p><strong>Prayer:</strong> Father, thank You for this Christmas Eve — keep me from fainting and help me do good with joy. Amen.</p><p><strong>Question:</strong> Who can you do good to today without expecting anything back?</p></article>
<article><img src="${basePath}/devotionals/fri_2026-12-25_page.png" alt="Friday, December 25 devotional page"><p>Friday, December 25</p><h3>That One Touch — We’re Still Celebrating Jesus</h3><p><strong>Luke 1:35</strong> — “The Holy Ghost shall come upon thee, and the power of the Highest shall overshadow thee: therefore also that holy thing which shall be born of thee shall be called the Son of God.”</p><p>Merry Christmas! Pastor Lorraine said it Sunday: that one touch Mary had, we're still celebrating it today — still celebrating Jesus. That's a powerful touch. In other words, Christmas is about the very One who came for you, and He can touch your life today too.</p><p><strong>Prayer:</strong> Lord Jesus, thank You for coming for me — touch my life today. Merry Christmas, and amen.</p><p><strong>Question:</strong> What are you thanking Jesus for this Christmas Day?</p></article>
<article><img src="${basePath}/devotionals/sat_2026-12-26_page.png" alt="Saturday, December 26 devotional page"><p>Saturday, December 26</p><h3>Rest for Your Soul</h3><p><strong>Matthew 11:29</strong> — “Take my yoke upon you, and learn of me; for I am meek and lowly in heart: and ye shall find rest unto your souls.”</p><p>All week we have heard it plain: you just need a touch from the Lord. His yoke is easy and His burden is light, and you shall find rest unto your soul. Don't give up — and if you're nearby, we'd love to have you with us tomorrow as we worship Him together.</p><p><strong>Prayer:</strong> Father, thank You for rest for my soul — help me learn of Jesus and walk in it. Amen.</p><p><strong>Question:</strong> How will you make room for His rest this weekend?</p></article>`

const devotionalDays = [
  ['mon', 'Monday', 'Dec 21', '2026-12-21'],
  ['tue', 'Tuesday', 'Dec 22', '2026-12-22'],
  ['wed', 'Wednesday', 'Dec 23', '2026-12-23'],
  ['thu', 'Thursday', 'Dec 24', '2026-12-24'],
  ['fri', 'Friday', 'Dec 25', '2026-12-25'],
  ['sat', 'Saturday', 'Dec 26', '2026-12-26'],
] as const
type DevotionalDay = readonly [id: string, name: string, label: string, isoDate: string]

function devotionalSection(
  heading: string,
  sectionId?: string,
  intro = pastDevotionalIntro,
  cardsHtml = devotionalCards,
  days: readonly DevotionalDay[] = devotionalDays,
  activeDay = 'sat',
  pastHref?: string
) {
  let dayIndex = 0
  // Every devotional page image (current week and past weeks) is a real
  // tappable link to the full-size image — the page says "Tap any page
  // image to see it full size," and Justin found tapping did nothing on
  // his phone (Dec 30, 2026) because these images were bare <img> tags.
  // Older archive weeks in content.ts already link their images this way.
  const linkedCardsHtml = cardsHtml.replace(
    /<img src="([^"]+)" alt="([^"]*)"\s*\/?>/g,
    '<a class="anb-devo-img-link" href="$1" target="_blank" rel="noopener noreferrer" ' +
      'aria-label="View $2 full size"><img src="$1" alt="$2"></a>'
  )
  const cards = linkedCardsHtml.replace(/<article>/g, () => {
    const day = days[dayIndex++]
    return `<article data-devo-day="${day[0]}" data-devo-date="${day[3]}"${day[0] === activeDay ? '' : ' hidden'}>`
  })
  const dayTabs = days
    .map(
      (day) =>
        `<button type="button" class="day-tab${day[0] === activeDay ? ' active' : ''}" data-devo-tab="${day[0]}" aria-pressed="${day[0] === activeDay}">${day[1]}<span>${day[2]}</span></button>`
    )
    .join('')
  // Justin approved (Dec 30, 2026) Past Devotionals access at BOTH the top
  // (link under the intro) and the bottom (button after the cards) of the
  // current-week section, which previously had neither.
  const pastTop = pastHref
    ? `<p class="anb-devo-past-top"><a href="${pastHref}" style="font-weight:700">📖 Browse Past Devotionals</a></p>`
    : ''
  const pastBottom = pastHref
    ? `<p style="text-align:center;margin:1.25rem auto 0"><a class="btn btn-blue" href="${pastHref}">📖 Browse Past Devotionals</a></p>`
    : ''
  return (
    `<section class="anb-devo"${sectionId ? ` id="${sectionId}"` : ''}><h2>${heading}</h2><p>${intro}</p><p class="anb-devo-tap-hint">Tap any page image to see it full size.</p>${pastTop}${sectionId === 'devotionals' ? '<div id="dayTabs" hidden></div>' : ''}` +
    `<div class="day-tabs" role="group" aria-label="Choose a devotional day">${dayTabs}</div><div class="anb-devo-grid anb-devo-single">${cards}</div>${pastBottom}</section>`
  )
}

// Justin approved this follow row under the home hero; keep the Listen section unchanged.
function withHomeUpdates(text: string) {
  let updated = text
    .replace(
      'Follow along on YouTube Community, Facebook, and YouTube each morning',
      'Follow along on YouTube Community, Facebook, and TikTok each morning'
    )
    .replace(
      /(<section[^>]*class="[^"]*\bwatch-top\b[^"]*"[^>]*>)/,
      `${homeFollowRow}${salvationHomeCard}$1`
    )
    .replace(
      /(?:&nbsp;|\s)*•(?:&nbsp;|\s)*This page will live at[\s\S]*?redirect here too\)\./g,
      ''
    )
    .replace(
      /<p style="text-align:center;margin:0"><span class="view-badge">[\s\S]*?<\/span><\/p>/g,
      ''
    )
    .replace(
      '<span class="platform-name">Apple Podcasts</span>',
      '<span class="platform-name">Apple</span>'
    )
    .replace(
      'Scan either code with your phone camera to open our secure ChurchTrac giving page. ' +
        'Both codes open the same page — the large one is easier to scan from a distance.',
      ''
    )
    .replace(/The QR codes are generated in your browser[^<]*/g, '')
    // Devotionals page: current week only in the main area; past weeks
    // (Dec 21-26, then the older week tabs) sit below under the archive heading.
    // Full-width top hero like Visit (Justin, Dec 31, 2026): only the
    // breadcrumb/kicker/title/intro are inside .std-hero; the Sunday banner,
    // devotional viewers, and archive controls stay outside it.
    .replace(
      /(<div class="sunday-banner" id="sundayBanner"[\s\S]*?<\/div>)\s*(<p class="crumbs">[\s\S]*?<\/p>)\s*<p class="kicker">Devotionals Archive • Past Weeks<\/p>\s*<h2>Past Devotionals, Week by Week<\/h2>\s*(<p class="lead">[\s\S]*?<\/p>)/,
      `<div class="std-hero">$2<p class="kicker">Daily Devotionals • Monday – Saturday</p><h2>Stay in the Word All Week</h2><p class="lead">A short devotional every morning, Monday through Saturday, drawn from Sunday's teaching — scripture, reflection, prayer, and one question to carry into your day.</p></div>$1<p class="kicker">Daily Devotionals • This Week</p>${devotionalSection(
        "This Week's Daily Devotionals — Dec 28, 2026 – Jan 2, 2027",
        'devotionals-current',
        currentDevotionalIntro,
        currentDevotionalCards(basePath),
        currentDevotionalDays,
        'mon',
        '#past-devotionals'
      )}<p class="kicker">Devotionals Archive • Past Weeks</p><h2 id="past-devotionals">Past Devotionals, Week by Week</h2>$3${devotionalSection(
        'Week of Dec 21 – 26, 2026'
      )}`
    )
    .replace(
      /<a[^>]*href="[^"]*#\/(what-we-believe|whats-coming-up|kids|transcripts)"[^>]*>[^<]*<\/a>/g,
      ''
    )
    .replace(/<a[^>]*>Home<\/a>/, '')
    // Justin flagged (Dec 30, 2026) duplicate Need Help: hero button + bottom
    // sticky bar. Remove the hero button only; the bottom bar (and the
    // /need-help/ page and footer link) stay.
    .replace(/<a class="btn btn-white" href="[^"]*need-help[^"]*"[^>]*>Need Help<\/a>/, '')
    .replace(/<a[^>]*href="[^"]*need-help[^"]*"[^>]*>Need Help<\/a>/, '')
    .replace('>Our Story<', '>About<')
    // Justin Dec 31, 2026: Kids & Families and Help & Hope in the top menu
    // before About (Visit / Watch / Listen / Devotionals / Kids & Families /
    // Help & Hope / About / Give). Kids & Families goes to Kids Faith.
    .replace(
      /(<a[^>]*href="[^"]*#\/our-story"[^>]*>About<\/a>)/,
      `<a href="${basePath}/kids-faith/">Kids &amp; Families</a><a href="${basePath}/help-and-hope/">Help &amp; Hope</a>$1`
    )
    // Visit standard page lives at /visit/ (Justin approved Dec 31, 2026);
    // the menu link lands there, not on the old hash route.
    .replace(
      /(<a[^>]*href=")[^"]*#\/plan-your-visit("[^>]*>Visit<\/a>)/,
      `$1${basePath}/visit/$2<a href="${basePath}/watch/">Watch</a><a href="${basePath}/listen/">Listen</a>`
    )
    // Justin (Dec 30, 2026): the Watch · Listen · Read heading links were not
    // obviously clickable and the homepage Latest Teaching card had no Listen
    // button. Plain heading; clear Watch on YouTube / Listen Podcast / Read
    // Transcript buttons below it instead (no "instead" wording anywhere).
    .replace(
      /<h2>Latest Teaching — <a[^>]*>Watch<\/a> · <a[^>]*>Listen<\/a> · <a[^>]*>Read<\/a><\/h2>/,
      '<h2>Latest Teaching</h2>'
    )
    .replace(
      '<a class="btn btn-blue" href="https://youtu.be/NVlE5Q57kzg" target="_blank" rel="noopener">▶ Watch on YouTube</a>',
      '<a class="btn btn-blue" href="https://youtu.be/NVlE5Q57kzg" target="_blank" rel="noopener">▶ Watch on YouTube</a>' +
        `<a class="btn btn-cream" href="${basePath}/listen/" style="border-color:#8A6A2A">🎧 Listen Podcast</a>`
    )
    // Justin (Dec 31, 2026): homepage Kids wording must match the 2-page
    // Kids Faith book (story/verse/prayer + coloring), not coloring only,
    // and must land on Kids Faith rather than the old coloring archive.
    .replace(
      '<b>For your kids</b><p>A free coloring page from this week\'s verse is ready in Kids &amp; Families. <a href="#/kids"><strong>Get this week\'s page →</strong></a></p>',
      `<b>Kids Faith book</b><p>This week's free 2-page book for your kids — a Bible story, verse and simple prayer to read together, plus a coloring page — is ready in Kids &amp; Families. <a href="${basePath}/kids-faith/"><strong>Get this week's book →</strong></a></p>`
    )
    .replace(
      '<a class="card explore-card" href="#/kids"><span class="xc-icon" aria-hidden="true">🖍️</span><h3>Kids &amp; Families</h3><p>This week\'s free coloring page, plus every past page in the archive — ready to download and print.</p></a>',
      `<a class="card explore-card" href="${basePath}/kids-faith/"><span class="xc-icon" aria-hidden="true">📖</span><h3>Kids &amp; Families</h3><p>This week's free 2-page Kids Faith book — story, verse, prayer and coloring page — plus past coloring pages, ready to read, download and print.</p></a>`
    )
  const heading = updated.indexOf('Stay in the Word All Week')
  if (heading >= 0) {
    const start = updated.lastIndexOf('<section', heading)
    const end = updated.indexOf('<section', heading)
    if (start >= 0 && end > start) {
      updated =
        updated.slice(0, start) +
        devotionalSection(
          "This Week's Daily Devotionals — Dec 28–Jan 2",
          'devotionals',
          currentDevotionalIntro,
          currentDevotionalCards(basePath),
          currentDevotionalDays,
          'mon',
          // Land directly at the past-weeks archive/dropdown, not the top
          // of the Devotionals page (Auditor PR #92 fail, carried Dec 30).
          '#past-devotionals'
        ) +
        updated.slice(end)
    }
  }
  // Home links that promise past weeks / the archive must land at the
  // past-weeks archive heading and dropdown, not the Devotionals page top.
  updated = updated
    .replace(
      '<a href="#/devotionals"><strong>browse past weeks →</strong></a>',
      '<a href="#past-devotionals"><strong>browse past weeks →</strong></a>'
    )
    .replace(
      '<a class="card explore-card" href="#/devotionals">',
      '<a class="card explore-card" href="#past-devotionals">'
    )
    .replace(
      '<a href="#/devotionals" style="font-weight:700">Browse the archive →</a>',
      '<a href="#past-devotionals" style="font-weight:700">Browse the archive →</a>'
    )
    // Giving-changed visitor line (restored Dec 30, 2026): only the two
    // transcripts whose recording mentions the old giving address
    // (Dec 13 + Dec 20 intros) get this separate line; PR #95 removed it
    // with the internal notes. No other transcript page shows it.
    .replace(
      /(<p class="archive-note"[^>]*>Scroll inside the box[^<]*<\/p>)(\s*<div class="transcript-box"[^>]*aria-label="Full transcript of (?:A Touch From The Lord|He That Does The Will Of His Father)[^"]*")/g,
      '$1<p class="archive-note" style="margin:0 0 10px">Giving options have changed since this recording. For current ways to give, visit <a href="https://anbministries.org/give">anbministries.org/give</a>.</p>$2'
    )
  // Clickable-links audit (Dec 30, 2026): plain phone/email text in the
  // generated body must be tappable on a phone. Exact-context replaces only,
  // so already-linked instances are never double-wrapped. Transcript text
  // mentioning the old ChurchTrac address stays plain (historical spoken
  // words; never link to ChurchTrac).
  updated = updated
    .replace(
      '📞 336-402-3351</p>',
      '📞 <a href="tel:+13364023351" style="color:inherit;font-weight:700;text-decoration:underline;text-underline-offset:3px">336-402-3351</a></p>'
    )
    .replace(
      'Stokesdale, NC 27357<br/>📞 336-402-3351</p>',
      'Stokesdale, NC 27357<br/>📞 <a href="tel:+13364023351" style="font-weight:700;text-decoration:underline;text-underline-offset:3px">336-402-3351</a></p>'
    )
    .replace(
      'Give &nbsp;•&nbsp; anbministries.org/give',
      'Give &nbsp;•&nbsp; <a href="#/give" style="color:inherit;font-weight:700;text-decoration:underline;text-underline-offset:3px">anbministries.org/give</a>'
    )
    .replace(
      '<span style="color:#F7FCFF;font-size:13.5px">anbmins@gmail.com',
      '<span style="color:#F7FCFF;font-size:13.5px"><a href="mailto:anbmins@gmail.com" style="color:inherit;font-weight:700;text-decoration:underline;text-underline-offset:3px">anbmins@gmail.com</a>'
    )
  updated = updated.replace(
    /class="btn btn-ghost btn-sm" href="(assets\/coloring-[^"]+)" target="_blank" rel="noopener">Open Full Size/g,
    'class="btn btn-ghost btn-sm anb-lb-open" href="$1">Open Full Size'
  )
  return withCurrentColoringPage(updated)
}

// Only the current Kids card changes. The coloring archive below it (Dec 20 and
// earlier) and past devotionals keep their own verses and pages.
function withCurrentColoringPage(text: string) {
  const start = text.indexOf('id="kids"')
  const end = text.indexOf('id="coloring-archive"', start)
  if (start < 0 || end < 0) return text
  const card = text
    .slice(start, end)
    .replace(
      'Week of Dec 20, 2026: “A Touch From The Lord”',
      'Week of Dec 27, 2026: “Time to Praise God”'
    )
    .replace('Verse: Matthew 11:28', 'Verse: Psalm 150:6')
    .replace(
      'Come unto me, all ye that labour and are heavy laden, and I will give you rest.',
      'Let every thing that hath breath praise the LORD. Praise ye the LORD.'
    )
    .replace(
      'talk about how Jesus invites us to come to Him and rest.',
      'talk about how God made everything that breathes to praise Him. When you sing, clap, pray, or say thank You to God, you are praising Him. Let every thing that hath breath praise the LORD!'
    )
    .replace(
      /(src|href)="(?:__BASE__\/church-)?assets\/coloring-matthew-11-28\.png"/g,
      `$1="${basePath}/coloring_psalm-150-6.jpg"`
    )
    .replace('download="coloring-matthew-11-28.png"', 'download="coloring-psalm-150-6.jpg"')
  return text.slice(0, start) + card + text.slice(end)
}

const directionsUrl =
  'https://www.google.com/maps/dir/?api=1&destination=9259+US-158%2C+Stokesdale%2C+NC+27357'
const accessibilityCss = `
.anb-footer{background:#111827;color:#fff;padding:2rem 1rem;font-family:inherit}
.anb-footer .anb-links a{justify-content:flex-start;padding:.5rem 0}
.anb-footer a{color:#fde68a;text-decoration:underline;text-underline-offset:3px}
.anb-footer-inner{max-width:72rem;margin:0 auto;display:grid;gap:1.5rem;grid-template-columns:repeat(auto-fit,minmax(220px,1fr))}
.anb-footer h2,.anb-footer h3{color:#fff;margin:0 0 .75rem}
.anb-footer p,.anb-footer li{line-height:1.6}
.anb-links{list-style:none;padding:0;margin:0;display:grid;gap:.5rem}
.anb-links a{min-height:48px;display:inline-flex;align-items:center;justify-content:center;padding:.75rem 1rem;border-radius:.5rem;font-weight:700}
/* Bottom quick-contact bar: smaller buttons, identical spec on every
   page (ChurchSite hash pages + SiteHeader standalone routes). */
.anb-sticky a{min-height:44px;display:inline-flex;align-items:center;justify-content:center;padding:.5rem .25rem;border-radius:.5rem;font-weight:700;font-size:.9rem;line-height:1.2}
input,select,textarea{font-size:16px}body{padding-bottom:72px}.nav-links a,.mobile-links a{min-height:44px;display:inline-flex;align-items:center}.anb-sticky{position:fixed;left:0;right:0;bottom:0;z-index:40;background:#111827;padding:.4rem max(.4rem,env(safe-area-inset-left)) calc(.4rem + env(safe-area-inset-bottom));display:grid;grid-template-columns:repeat(4,1fr);gap:.4rem;box-shadow:0 -4px 20px rgba(0,0,0,.35);font-family:"Public Sans",system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif}
.anb-sticky a{background:#fff;color:#111827;text-decoration:none;text-align:center}
.anb-sticky a:first-child{background:#efe3af;color:#111827}
a:focus-visible,button:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible{outline:3px solid #f7c948!important;outline-offset:3px}
.btn{min-height:48px;display:inline-flex;align-items:center;justify-content:center}
@media (min-width:861px){.menu-btn{display:none!important}}
/* Header height standard (Justin, Jan 1, 2027): Watch-page top bar on
   every page, homepage included — 68px (10px padding around 48px
   Menu/Give). The .wrap padding shorthand in content.ts (0 18px, phone
   gutters 0 24px) has the same specificity as .nav-in and comes later,
   so it wiped the nav's vertical padding and Home showed a tight 48px
   bar. .nav .nav-in outranks it; accessibilityCss is injected after
   churchStyle. SiteHeader.tsx locks the same token. */
.nav .nav-in{min-height:var(--anb-header-height,68px);padding-top:10px;padding-bottom:10px;box-sizing:border-box}
/* Header church-name color (Justin, Jan 1, 2027 screenshot): in dark mode
   content.ts flips the hash-page bar to dark navy rgba(11,30,51,.96) but
   never flipped the name color, so "A New Beginning" stayed dark navy on
   dark navy — missing/unreadable, "Triad Church of Faith" gray. White name
   + pale-blue sub-line on the dark bar, matching SiteHeader standalone
   routes. Light mode keeps dark navy name on the white bar. Name only;
   68px height, logo, Menu and Give unchanged. */
@media (prefers-color-scheme:dark){.nav .logo,.nav .logo b{color:#FFFFFF}.nav .logo small{color:#DCEEFF}}
/* Header consistency (issue #70): mirror SiteHeader.tsx exactly so Home matches Need Help, Watch and Listen at every width. */ .nav-in>.btn,.nav .btn-give{flex:0 0 auto;padding:10px 16px;min-height:48px;font-size:14px} @media (max-width:860px){.nav .wrap{padding:0 16px}.nav-in{gap:8px}.nav .logo{flex:1 1 auto;gap:9px}.nav .logo>span{min-width:0}.nav .logo-mark-img{width:40px;height:40px;flex:0 0 auto}.nav .menu-btn{display:inline-flex;flex:0 0 auto;margin:0;padding:10px 13px;min-height:48px;font-size:14px}.nav-in>.btn,.nav .btn-give{flex:0 0 auto;padding:10px 16px;min-height:48px;font-size:14px}} @media (max-width:480px){.nav-in{gap:6px}.nav .logo-mark-img{width:36px;height:36px}.nav .logo b{font-size:13.5px}.nav .logo small{font-size:9.5px;letter-spacing:.05em}.nav .logo .loc{display:none}.nav .menu-btn{padding:9px 11px!important}.nav-in>.btn,.nav .btn-give{padding:9px 13px!important}}
img{max-width:100%;height:auto}
@media (prefers-reduced-motion:reduce){*{scroll-behavior:auto!important;transition:none!important}}
.anb-follow{background:#fff;padding:1.5rem 1rem;text-align:center}
.anb-follow-inner{max-width:72rem;margin:0 auto}
.anb-follow p{margin:0 auto 1rem;max-width:44rem;line-height:1.6;color:#102a43;font-size:1.05rem}
.anb-follow-pills{display:flex;flex-wrap:wrap;gap:.65rem;justify-content:center}
.anb-follow-pills a{min-height:48px;display:inline-flex;align-items:center;padding:.65rem 1.1rem;border:2px solid #004a82;border-radius:999px;color:#004a82;background:#fff;font-weight:700;text-decoration:none}
.anb-follow-pills a:hover{background:#efe3af}
.anb-devo{padding:2rem 1rem;background:#fff;color:#102a43}
.anb-devo>h2{color:#0b2a4a}
.anb-devo>p{color:#243b53;line-height:1.6}
.anb-devo>h2,.anb-devo>p{max-width:72rem;margin:0 auto 1rem}
.anb-devo a{color:#004a82;text-decoration:underline;text-underline-offset:3px}
.anb-devo a.btn{color:#fff;text-decoration:none}
.anb-devo-past-top a{display:inline-flex;align-items:center;min-height:48px}
#past-devotionals{scroll-margin-top:90px}
.anb-devo-grid article{color:#102a43}
.anb-devo-grid article h3{color:#0b2a4a}
.anb-devo-grid article p{color:#243b53}
.anb-devo-grid{max-width:72rem;margin:0 auto;display:grid;gap:1.25rem;grid-template-columns:repeat(auto-fit,minmax(260px,1fr))}
.anb-devo-grid article{border:1px solid #d7e3ee;border-radius:16px;padding:1rem;background:#f6f9fc}
.anb-devo-grid img{width:100%;height:auto;border-radius:12px}
.anb-devo-img-link{display:block;line-height:0;border-radius:12px}
.anb-devo-tap-hint{font-size:.95rem}
/* Photo-then-heading cards (Visit entrance/parking): breathing room
   between photo and heading, matching pastor cards (14-16px). */
.card figcaption{margin-top:16px}
.nav{font-family:"Public Sans",system-ui,sans-serif}.nav .wrap{max-width:1120px;padding-left:18px;padding-right:18px}.nav-in{display:flex;align-items:center;gap:14px;padding:10px 0}.nav .logo{display:flex;align-items:center;gap:11px;min-width:0}.nav .logo-mark-img{width:46px;height:46px;flex:0 0 auto}.nav .logo b{font-size:15px;line-height:1.1}.nav .logo small{font-size:11px;line-height:1.2}.nav .nav-links a{font-size:13px;padding:10px 7px;min-height:48px;white-space:nowrap}.nav .btn-give,.nav .menu-btn{font-size:14px;min-height:48px}.nav .btn-give{padding:10px 16px}@media(max-width:860px){.nav .wrap{padding-left:16px;padding-right:16px}.nav-in{gap:8px}.nav .logo{gap:9px}.nav .logo-mark-img{width:40px;height:40px}.nav .menu-btn{padding:10px 13px}.nav .btn-give{padding:10px 16px}}@media(max-width:480px){.nav-in{gap:6px}.nav .logo-mark-img{width:36px;height:36px}.nav .logo b{font-size:13.5px}.nav .logo small{font-size:9.5px}.nav .logo .loc{display:none}.nav .menu-btn{padding:9px 11px}.nav .btn-give{padding:9px 13px}}.anb-devo-grid p{line-height:1.6}.anb-devo .day-tabs{max-width:72rem;margin:0 auto 1rem;display:flex;flex-wrap:wrap;gap:.5rem}.anb-devo .day-tab{min-height:48px;padding:.55rem .9rem;border:2px solid #0b4f71;border-radius:999px;background:#fff;color:#0b4f71;font:inherit;font-weight:700;cursor:pointer;flex-direction:column;gap:0}.anb-devo .day-tab span{display:block;font-size:.8rem;font-weight:400}.anb-devo .day-tab.active{background:#0b4f71;color:#fff}.anb-devo-single{grid-template-columns:minmax(0,42rem);justify-content:center}.anb-devo-grid article[hidden]{display:none}@media(max-width:560px){.anb-devo .day-tabs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr))}.anb-devo .day-tab{padding:.5rem .25rem}}
/* Mobile layout tidy-ups. */
/* .loc hide breakpoint is 480px in the header-consistency block above (issue #70). */
@media(max-width:759px){.quick-grid a:last-child:nth-child(odd){grid-column:1/-1}}
@media(max-width:560px){.day-tabs:not(.archive-day-tabs){display:grid;grid-template-columns:repeat(3,1fr)}.day-tabs:not(.archive-day-tabs) button{justify-content:center;padding:10px 8px}}
/* TODAY badge: date-exact (Eastern Time), current week only — see devotionalViewer.ts. */
.anb-devo .day-tab .anb-today-badge{display:inline-block;margin:.25rem auto 0;background:#efe3af;color:#2b1e08;border:1px solid #8a6a2a;border-radius:999px;padding:.12rem .5rem;font-size:.68rem;font-weight:800;letter-spacing:.06em;line-height:1.2}
.anb-devo[hidden],[data-week-panel][hidden],#archiveDayTabs[hidden],#weekTabs[hidden]{display:none}
/* Past-week dropdown: choose a week, then tap a day (Justin, Dec 30, 2026). */
.anb-week-picker{max-width:72rem;margin:0 auto 1rem;padding:0 1rem;color:#102a43}
.anb-week-picker label{display:block;font-weight:800;color:#0b2a4a;margin:0 0 .4rem}
.anb-week-picker select{width:min(100%,28rem);min-height:52px;font:inherit;font-size:16px;font-weight:700;color:#0b2a4a;background:#fff;border:2px solid #004a82;border-radius:999px;padding:.7rem 1rem}
.anb-week-picker p{color:#243b53;margin:.5rem 0 0}
`
export default function ChurchSite() {
  const ran = useRef(false)

  useEffect(() => {
    if (ran.current) return
    ran.current = true
    // Prep site is a hash-routed single-page app; run its script once mounted.
    const el = document.createElement('script')
    el.textContent = withBase(churchScript)
    document.body.appendChild(el)
    // TODAY badge (Eastern Time, date-exact), day tabs, and the past-week
    // dropdown. Runs after the legacy script above so its weekday-only
    // archive "Today" label can be stripped — past weeks never show TODAY.
    initDevotionalViewer(document)
    initImageLightbox(document)
  }, [])

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: churchStyle }} />
      <div dangerouslySetInnerHTML={{ __html: withBase(withHomeUpdates(churchBody)) }} />
      <VisitPhotos />
      <style>{accessibilityCss}</style>
      <section className="anb-footer" aria-label="Church contact and service information">
        <div className="anb-footer-inner">
          <section>
            <h2>A New Beginning Triad Church of Faith</h2>
            <p>
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Get directions to 9259 US-158, Stokesdale, NC 27357 on Google Maps"
              >
                9259 US-158, Stokesdale, NC 27357
              </a>
            </p>
            <p>
              <a href="tel:+13364023351">Call 336-402-3351</a> |{' '}
              <a href="sms:+13364023351">Text 336-402-3351</a>
            </p>
            <p>
              <a href="mailto:anbmins@gmail.com">anbmins@gmail.com</a>
            </p>
          </section>
          <section>
            <h3>Service Times</h3>
            <ul className="anb-links">
              <li>Sunday Main Service: 10:45-11:30 AM</li>
              <li>Tuesday Main Service: 11:00 AM-12:00 PM</li>
              <li>
                Intercessory Prayer, Monday-Saturday: 8:30-9:00 AM, by invitation — call or message
                us
              </li>
              <li>YouTube: Sundays at 1:00 PM</li>
            </ul>
          </section>
          <section>
            <h3>Quick Links</h3>
            <ul className="anb-links">
              <li>
                <a href={`${basePath}/visit/`}>Plan Your Visit</a>
              </li>
              <li>
                <a href="https://youtu.be/NVlE5Q57kzg" target="_blank" rel="noopener noreferrer">
                  Watch Latest Teaching
                </a>
              </li>
              <li>
                <a href="#prayer" data-analytics-event="prayer_click">
                  Prayer
                </a>
              </li>
              <li>
                <a
                  href="mailto:anbmins@gmail.com?subject=Prayer%20Request"
                  data-analytics-event="prayer_click"
                >
                  Email a Prayer Request
                </a>
              </li>
              <li>
                <a href={`${basePath}/kids-faith/`}>Kids &amp; Families</a>
              </li>
              <li>
                <a href={`${basePath}/help-and-hope/`}>Help &amp; Hope</a>
              </li>
              <li>
                <a href={`${basePath}/community-resources/`}>Community Resources</a>
              </li>
              <li>
                <a href={`${basePath}/need-help/`} data-analytics-event="need_help_form">
                  Need Help
                </a>
              </li>
              <li>
                <a href={directionsUrl} target="_blank" rel="noopener noreferrer">
                  Directions on Google Maps
                </a>
              </li>
            </ul>
          </section>
          <section>
            <h3>Follow Us</h3>
            <ul className="anb-links">
              <li>
                <a
                  href="https://www.facebook.com/ANBTCF"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="A New Beginning on Facebook"
                >
                  Facebook
                </a>
              </li>
              <li>
                <a
                  href="https://www.youtube.com/@anbministries"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="A New Beginning on YouTube"
                >
                  YouTube
                </a>
              </li>
              <li>
                <a
                  href="https://www.tiktok.com/@anbministries"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="A New Beginning on TikTok"
                >
                  TikTok
                </a>
              </li>
              <li>
                <a
                  href="https://x.com/anbministries"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="A New Beginning on X"
                >
                  X
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/company/a-new-beginning-triad-church-of-faith"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="A New Beginning on LinkedIn"
                >
                  LinkedIn
                </a>
              </li>
            </ul>
          </section>
        </div>
      </section>
      <nav className="anb-sticky" aria-label="Quick contact">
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
        <a href={`${basePath}/need-help/`} data-analytics-event="need_help_form">
          Need Help
        </a>
      </nav>
    </>
  )
}
