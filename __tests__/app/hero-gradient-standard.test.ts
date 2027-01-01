// Hero gradient standard (Justin, Dec 31, 2026): every page hero uses the
// exact fading blue gradient of the Watch/Listen hero, not flat #0095D8.
// Justin flagged Need Help's flat light-blue hero against Listen's fading
// gradient on his phone and asked for the gradient everywhere as standard.

import fs from 'fs'
import path from 'path'

const SRC_DIR = path.join(__dirname, '../../src')
const read = (rel: string) => fs.readFileSync(path.join(SRC_DIR, rel), 'utf8')

const globalsCss = read('app/globals.css')
const brandedTeachingPage = read('components/church-site/BrandedTeachingPage.tsx')

describe('hero gradient standard', () => {
  it('defines the exact Watch/Listen gradient once in globals.css', () => {
    expect(globalsCss).toContain(
      '--anb-hero-gradient: linear-gradient(135deg, #00a3e8 0%, #0077b6 30%, ' +
        '#004a82 72%, #00365e 100%);',
    )
    expect(globalsCss).toContain(
      '--anb-hero-gold-rule: linear-gradient(90deg, #efe3af, #f5c045, #efe3af);',
    )
    // The reference hero itself keeps the same stops.
    expect(brandedTeachingPage).toContain(
      'linear-gradient(135deg,#00A3E8 0%,#0077B6 30%,#004A82 72%,#00365E 100%)',
    )
  })

  it.each([
    ['app/need-help/page.tsx', '.anb-nh-hero{background:var(--anb-hero-gradient)'],
    ['app/beginning-steps/page.tsx', '.anb-steps-hero{background:var(--anb-hero-gradient)'],
    ['app/kids-faith/page.tsx', '.anb-kids-hero{background:var(--anb-hero-gradient)'],
    [
      'app/community-resources/CommunityResourcesFilter.tsx',
      "background: 'var(--anb-hero-gradient)'",
    ],
    ['app/visit/page.tsx', '.anb-visit-hero{background:var(--anb-hero-gradient)'],
    ['app/help-and-hope/page.tsx', '.anb-std-hero{background:var(--anb-hero-gradient)'],
    ['app/why-we-give/page.tsx', '.anb-std-hero{background:var(--anb-hero-gradient)'],
  ])('%s hero uses the standard gradient, not flat blue', (rel, heroRule) => {
    const source = read(rel)
    expect(source).toContain(heroRule)
    expect(source).not.toContain('-hero{background:#0095d8')
    expect(source).not.toContain("background: '#0095D8',\n            borderBottom")
  })

  it('hash pages (About/Give/Transcripts) use the exact gradient hero', () => {
    const content = read('components/church-site/content.ts')
    expect(content).toContain(
      '.std-hero{background:linear-gradient(135deg,#00A3E8 0%,#0077B6 30%,#004A82 72%,#00365E 100%)',
    )
    expect(content).toContain(
      '.give-hero{background:linear-gradient(135deg,#00A3E8 0%,#0077B6 30%,#004A82 72%,#00365E 100%)',
    )
    expect(content).not.toContain('.give-hero{background:linear-gradient(135deg,var(--blue-deep)')
    expect(content).toContain('class="give-hero std-hero"')
    expect(content).toContain('Read the Teaching')
    expect(content).toContain('Meet Our Pastors')
  })

  it('small hero text is light on the gradient, never dark navy', () => {
    expect(read('app/need-help/page.tsx')).toContain('color:#dceeff;margin:0;text-shadow:')
    expect(read('app/beginning-steps/page.tsx')).toContain(
      '.anb-steps-hero p{font-size:20px;max-width:700px;margin:0 auto 14px;' +
        'color:#dceeff;text-shadow:',
    )
    expect(read('app/community-resources/CommunityResourcesFilter.tsx')).toContain(
      "color: '#DCEEFF'",
    )
  })
})
