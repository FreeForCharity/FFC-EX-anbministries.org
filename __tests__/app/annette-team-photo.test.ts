// Annette Scales team photo (Justin confirmed identity + website
// permission Jan 1, 2027 9:14 p.m. EST; photo sent by Pastor Lorraine
// by text Jan 1, 2027). White-background square matching the
// James/Lorraine/Justin team standard; AS monogram replaced.

import fs from 'fs'
import path from 'path'

const ROOT = path.join(__dirname, '../..')

describe('Annette Scales team photo', () => {
  it('About leadership card shows her photo, not the AS monogram', () => {
    const content = fs.readFileSync(
      path.join(ROOT, 'src/components/church-site/content.ts'),
      'utf8'
    )
    expect(content).toContain(
      '__BASE__/church-assets/annette-scales-team-white.svg'
    )
    expect(content).toContain('alt="Annette Scales"')
    expect(content).not.toContain(
      '>AS</div><h3 style="margin:0 0 6px">Annette Scales</h3>'
    )
  })

  it('photo asset exists as an SVG wrapper embedding a JPEG', () => {
    const svg = fs.readFileSync(
      path.join(ROOT, 'public/church-assets/annette-scales-team-white.svg'),
      'utf8'
    )
    expect(svg).toContain('viewBox="0 0 1080 1080"')
    expect(svg).toContain('data:image/jpeg;base64,')
  })
})
