// Header church-name color (Justin, Jan 1, 2027 screenshot): homepage top
// bar in dark mode showed "A New Beginning" dark navy on dark navy —
// missing/unreadable — with "Triad Church of Faith" gray underneath.
// content.ts flips the hash-page bar background in dark mode but never
// flipped the name color. Both headers must show a white church name on
// the dark bar; light mode keeps the dark name on the white bar. The 68px
// height, logo, Menu and Give are unchanged.

import fs from 'fs'
import path from 'path'

const SRC_DIR = path.join(__dirname, '../../src')
const read = (rel: string) => fs.readFileSync(path.join(SRC_DIR, rel), 'utf8')

describe('header church-name color', () => {
  it('hash pages (Home/About/Give/Devotionals/Transcripts/Our Story) show a white name on the dark bar', () => {
    expect(read('components/church-site/ChurchSite.tsx')).toContain(
      '@media (prefers-color-scheme:dark){.nav .logo,.nav .logo b{color:#FFFFFF}.nav .logo small{color:#DCEEFF}}'
    )
  })

  it('SiteHeader standalone routes show the same white name on the dark bar', () => {
    const header = read('components/church-site/SiteHeader.tsx')
    expect(header).toContain('.anb-site-logo,.anb-site-logo b{color:#FFFFFF}')
    expect(header).toContain('.anb-site-logo small{color:#DCEEFF}')
  })

  it('light mode keeps a readable dark name on the white bar', () => {
    expect(read('components/church-site/SiteHeader.tsx')).toContain(
      '.anb-site-nav{position:sticky;top:0;z-index:50;background:rgba(255,255,255,.96);backdrop-filter:blur(10px);border-bottom:1px solid #DCE8F2;color:#102A43}'
    )
  })

  it('68px header height standard is preserved in both headers', () => {
    expect(read('components/church-site/ChurchSite.tsx')).toContain(
      '.nav .nav-in{min-height:var(--anb-header-height,68px)'
    )
    expect(read('components/church-site/SiteHeader.tsx')).toContain(
      'min-height:var(--anb-header-height,68px)'
    )
  })
})
