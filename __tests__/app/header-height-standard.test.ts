// Header height standard (Justin, Jan 1, 2027): the top bar is the
// Watch-page height on every page, homepage included — 68px (10px
// top/bottom padding around the 48px Menu/Give buttons). Justin's
// screenshots showed Watch roomy while Home was tight with the church
// name and buttons crowding the bar edges: the .wrap padding shorthand
// in content.ts wiped the hash-page nav's vertical padding, while
// SiteHeader standalone routes kept it.

import fs from 'fs'
import path from 'path'

const SRC_DIR = path.join(__dirname, '../../src')
const read = (rel: string) => fs.readFileSync(path.join(SRC_DIR, rel), 'utf8')

describe('header height standard', () => {
  it('defines the 68px header height once in globals.css', () => {
    expect(read('app/globals.css')).toContain('--anb-header-height: 68px;')
  })

  it('SiteHeader standalone routes lock the standard height', () => {
    expect(read('components/church-site/SiteHeader.tsx')).toContain(
      '.anb-site-nav-in{display:flex;align-items:center;gap:14px;padding-top:10px;padding-bottom:10px;min-height:var(--anb-header-height,68px)}'
    )
  })

  it('hash pages (Home included) lock the same height over the .wrap shorthand', () => {
    expect(read('components/church-site/ChurchSite.tsx')).toContain(
      '.nav .nav-in{min-height:var(--anb-header-height,68px);padding-top:10px;padding-bottom:10px;box-sizing:border-box}'
    )
  })
})
