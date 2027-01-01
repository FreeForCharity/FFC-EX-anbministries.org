// Page background standard (Justin, Jan 1, 2027): below the gold hero rule
// every inner page sits on white, in light and dark phone settings alike.
// Justin's screenshots showed Devotionals dark navy under the hero while
// Kids Faith was white — hash pages flipped with prefers-color-scheme,
// standalone routes did not.

import fs from 'fs'
import path from 'path'

const SRC_DIR = path.join(__dirname, '../../src')
const read = (rel: string) => fs.readFileSync(path.join(SRC_DIR, rel), 'utf8')

describe('page background standard', () => {
  it('defines the white page background once in globals.css', () => {
    expect(read('app/globals.css')).toContain('--anb-page-bg: #ffffff;')
  })

  it.each([
    ['app/visit/page.tsx', '.anb-visit{background:var(--anb-page-bg);'],
    ['app/need-help/page.tsx', '.anb-nh{background:var(--anb-page-bg);'],
    ['app/help-and-hope/page.tsx', '.anb-std{background:var(--anb-page-bg);'],
    ['app/why-we-give/page.tsx', '.anb-std{background:var(--anb-page-bg);'],
    ['app/kids-faith/page.tsx', '.anb-kids{background:var(--anb-page-bg);'],
    [
      'app/community-resources/CommunityResourcesFilter.tsx',
      "background: 'var(--anb-page-bg)'",
    ],
    [
      'components/church-site/BrandedTeachingPage.tsx',
      'background:var(--anb-page-bg,#fff);color:#102A43',
    ],
  ])('%s page background below the hero is white', (rel, rule) => {
    expect(read(rel)).toContain(rule)
  })

  it('hash pages stay white in dark mode (no variable flip)', () => {
    const content = read('components/church-site/content.ts')
    expect(content).toContain('background:#FFFFFF;color:var(--ink)')
    expect(content).not.toContain('--bg:#071625')
    expect(content).not.toContain('--paper:#0B1E33')
    // Intentional navy bands stay navy.
    expect(content).toContain('section#connect{background:var(--blue-deep)')
  })
})
