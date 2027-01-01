import { classifyLinkClick, CHURCH_ADDRESS } from '@/lib/analytics-events'

const page = '/watch/'
describe('classifyLinkClick', () => {
  it('call', () => {
    expect(
      classifyLinkClick({ href: 'tel:+13364023351', text: 'Call', pagePath: page })?.event
    ).toBe('call_click')
  })
  it('directions to church address', () => {
    const e = classifyLinkClick({
      href: 'https://www.google.com/maps/dir/?api=1&destination=9259+US-158%2C+Stokesdale%2C+NC+27357',
      text: 'Directions',
      pagePath: page,
    })
    expect(e?.event).toBe('directions_click')
    expect(e?.destination_address).toBe(CHURCH_ADDRESS)
  })
  it('prayer mailto', () => {
    expect(
      classifyLinkClick({
        href: 'mailto:anbmins@gmail.com?subject=Prayer%20Request',
        text: 'Prayer',
        pagePath: page,
      })?.event
    ).toBe('prayer_click')
  })
  it('message sms and explicit Message Us', () => {
    expect(
      classifyLinkClick({ href: 'sms:+13364023351', text: 'Text', pagePath: page })?.event
    ).toBe('message_click')
    expect(
      classifyLinkClick({
        href: '/need-help/',
        text: 'Message Us',
        pagePath: '/beginning-steps/',
        explicitEvent: 'message_click',
      })?.event
    ).toBe('message_click')
  })
  it('need help form open, no contents', () => {
    const e = classifyLinkClick({
      href: 'https://docs.google.com/forms/d/e/abc/viewform',
      text: 'Request Help',
      pagePath: '/need-help/',
    })
    expect(e).toMatchObject({ event: 'need_help_form', form_action: 'open' })
  })
  it('watch outbound with video id, no query leak', () => {
    const e = classifyLinkClick({
      href: 'https://www.youtube.com/watch?v=NVlE5Q57kzg&t=5',
      text: 'Watch on YouTube',
      pagePath: page,
    })
    expect(e).toMatchObject({ event: 'watch_click', video_id: 'NVlE5Q57kzg' })
    expect(e?.link_url).not.toContain('?')
  })
  it('prayer anchors with hash-only intent', () => {
    expect(
      classifyLinkClick({ href: '/#prayer', text: 'I Need Prayer', pagePath: '/help-and-hope/' })
        ?.event
    ).toBe('prayer_click')
    expect(classifyLinkClick({ href: '#prayer', text: 'Prayer', pagePath: page })?.event).toBe(
      'prayer_click'
    )
  })
  it('need help route and legacy /help fire form open, help-and-hope does not', () => {
    expect(
      classifyLinkClick({ href: '/need-help/', text: 'Need Help', pagePath: page })
    ).toMatchObject({ event: 'need_help_form', form_action: 'open' })
    expect(classifyLinkClick({ href: '/help', text: 'Need Help', pagePath: page })?.event).toBe(
      'need_help_form'
    )
    expect(
      classifyLinkClick({ href: '/help-and-hope/', text: 'Help & Hope', pagePath: page })
    ).toBeNull()
  })
  it('sticky variants: dashed sms, maps host, address text', () => {
    expect(
      classifyLinkClick({ href: 'sms:+1-336-402-3351', text: 'Text', pagePath: page })?.event
    ).toBe('message_click')
    expect(
      classifyLinkClick({
        href: 'https://maps.google.com/?q=9259+US-158',
        text: '9259 US-158',
        pagePath: page,
      })?.event
    ).toBe('directions_click')
  })
  it('ordinary links untracked', () => {
    expect(classifyLinkClick({ href: '/visit/', text: 'Visit', pagePath: page })).toBeNull()
  })
})
