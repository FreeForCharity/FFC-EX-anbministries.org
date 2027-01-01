// Obvious-clickable standard (Justin + Auditor, Dec 31, 2026): inline
// phone / email / website / prose links must look tappable, not plain.
// Auditor FAIL was the Visit phone number rendering as plain text because
// the church-site stylesheet sets `a { color: inherit }` with no underline.

import fs from 'fs'
import path from 'path'

const SRC_DIR = path.join(__dirname, '../../src')
const globalsCss = fs.readFileSync(path.join(SRC_DIR, 'app/globals.css'), 'utf8')
const visitPhotos = fs.readFileSync(
  path.join(SRC_DIR, 'components/church-site/VisitPhotos.tsx'),
  'utf8'
)
const churchSite = fs.readFileSync(
  path.join(SRC_DIR, 'components/church-site/ChurchSite.tsx'),
  'utf8'
)

describe('obvious-clickable link standard', () => {
  it('underlines prose links and contact links sitewide', () => {
    expect(globalsCss).toContain(':where(p, td, dd, figcaption, blockquote, address)')
    expect(globalsCss).toContain("a[href^='tel:']:not([class*='btn']):not(.anb-sticky a)")
    expect(globalsCss).toContain(':not(.anb-site-quick-bar a)')
    expect(globalsCss).toContain("a[href^='sms:']:not([class*='btn'])")
    expect(globalsCss).toContain("a[href^='mailto:']:not([class*='btn'])")
    expect(globalsCss).toContain('text-decoration: underline')
    expect(globalsCss).toContain('text-underline-offset: 3px')
  })

  it('keeps button-shaped links excluded from the prose rule', () => {
    expect(globalsCss).toContain("a:not([class*='btn']):not(.explore-card)")
  })

  it('Visit phone and address are explicit underlined links', () => {
    expect(visitPhotos).toContain('href="tel:+13364023351"')
    expect(visitPhotos).toContain('destination=9259+US-158')
    expect(visitPhotos.match(/text-decoration:underline/g)).toHaveLength(2)
  })

  it('injected phone, email, and give links carry an underline', () => {
    expect(churchSite).toContain(
      'href="tel:+13364023351" style="color:inherit;font-weight:700;text-decoration:underline'
    )
    expect(churchSite).toContain(
      'href="mailto:anbmins@gmail.com" style="color:inherit;font-weight:700;text-decoration:underline'
    )
    expect(churchSite).toContain(
      'href="#/give" style="color:inherit;font-weight:700;text-decoration:underline'
    )
  })
})
