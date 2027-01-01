import { readFileSync } from 'node:fs'
import { join } from 'node:path'

const read = (rel: string) => readFileSync(join(process.cwd(), 'src', rel), 'utf8')

describe('Beginning Steps and Community Resources standard frame', () => {
  it('Beginning Steps uses full-width hero, breadcrumb, action buttons, white below', () => {
    const page = read('app/beginning-steps/page.tsx')
    expect(page).toContain('.anb-steps{background:var(--anb-page-bg)')
    expect(page).toContain(
      '.anb-steps-hero{background:var(--anb-hero-gradient);color:#fff;position:relative;padding:14px 0 18px}'
    )
    expect(page).toContain('Home</Link> &gt; <span aria-current="page">Beginning Steps</span>')
    expect(page).not.toContain('anb-steps-chip')
    expect(page).toContain('Start with Step 1. The rest is here when you are ready.')
    expect(page).toContain('How to Receive Jesus')
    expect(page).toContain('Message Us')
    expect(page).toContain('anb-steps-actions')
    expect(page).not.toContain('anb-steps-logo')
    expect(page).not.toContain('border-radius:26px')
    expect(page).not.toContain('anb-logo-transparent')
  })

  it('Community Resources uses full-width hero with breadcrumb inside', () => {
    const page = read('app/community-resources/CommunityResourcesFilter.tsx')
    expect(page).toContain("background: 'var(--anb-page-bg)'")
    expect(page).toContain("background: 'var(--anb-hero-gradient)'")
    expect(page).toContain("borderBottom: '6px solid #E8C594'")
    expect(page).toContain("padding: '20px 0 26px'")
    expect(page).toContain('<span aria-current="page">Community Resources</span>')
    expect(page).toContain(
      "background: 'var(--anb-hero-gradient)',\n            borderBottom: '6px solid #E8C594',\n            padding: '20px 0 26px'"
    )
  })
})
