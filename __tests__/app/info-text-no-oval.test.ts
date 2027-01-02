// Info text is not a button (Justin, Jan 1, 2027 screenshot): homepage
// Sun/Tue/Prayer times in white ovals felt clickable. Non-clickable info
// (times, guardrails, eyebrow labels) renders as plain text sitewide;
// real actions (Plan Your Visit, Watch, filters, Call) keep button ovals.
import fs from 'fs'
import path from 'path'

const SRC = path.join(__dirname, '../../src')
const read = (rel: string) => fs.readFileSync(path.join(SRC, rel), 'utf8')

describe('info text without ovals', () => {
  it('homepage times are plain text, Plan/Watch stay buttons', () => {
    const content = read('components/church-site/content.ts')
    expect(content).toContain('.times{display:flex;flex-direction:column')
    expect(content).toContain('background:rgba(0,47,82,.55)')
    expect(content).toContain('.std-hero .std-chip{color:#fff')
    expect(content).not.toContain('.std-hero .std-chip{background:#fff')
    expect(content).toContain('.event-date{display:block')
    expect(content).toContain('6 devotionals')
    expect(content).toContain('.chip{color:#fff;font-size:16px;font-weight:800')
    expect(content).not.toContain('.chip{background:#fff')
    expect(content).toContain('Plan Your Visit')
    expect(content).toContain('Watch Latest Teaching')
  })

  it('standalone info chips and eyebrow pills are plain text', () => {
    for (const page of [
      'app/visit/page.tsx',
      'app/help-and-hope/page.tsx',
      'app/need-help/page.tsx',
      'app/why-we-give/page.tsx',
    ]) {
      const src = read(page)
      expect(src).not.toMatch(/-chip\{background:#fff/)
      expect(src).toContain('background:rgba(0,47,82,.55)')
      expect(src).toMatch(/-pill\{[^}]*border-radius:6px/)
    }
    const branded = read('components/church-site/BrandedTeachingPage.tsx')
    expect(branded).not.toContain('.anb-tp-chip{display:inline-flex')
    expect(branded).toContain('.anb-tp-chip{font-weight:700')
    expect(branded).toContain(
      '.anb-tp-hero .anb-tp-kicker{display:inline-block;background:#002F52;padding:4px 10px;border-radius:6px}'
    )
    expect(read('app/beginning-steps/page.tsx')).toMatch(
      /anb-steps-eyebrow\{[^}]*border-radius:6px/
    )
    expect(read('app/kids-faith/page.tsx')).toContain('.anb-kids-eyebrow{letter-spacing:.16em')
  })

  it('community filters stay clickable ovals', () => {
    expect(read('app/community-resources/CommunityResourcesFilter.tsx')).toContain(
      'borderRadius: 999'
    )
  })
})
