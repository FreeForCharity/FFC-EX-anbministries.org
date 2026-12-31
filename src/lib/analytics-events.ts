// Conversion events pushed to the GTM dataLayer (container GTM-MT2HSLSZ).
// GTM/GA4/Ads configuration lives outside this repo; this module only
// guarantees the site emits one clearly named event per meaningful action,
// with no personal data: no form contents, no prayer text, no query strings
// beyond a public YouTube video id. Approved by Justin Dec 31, 2026.

export type ConversionEventName =
  | 'call_click'
  | 'directions_click'
  | 'prayer_click'
  | 'message_click'
  | 'need_help_form'
  | 'watch_click'
  | 'video_play'

export interface ConversionEvent {
  event: ConversionEventName
  page_path: string
  link_text?: string
  link_url?: string
  contact_method?: string
  destination_address?: string
  form_action?: string
  video_id?: string
  video_title?: string
  [key: string]: string | undefined
}

export const CHURCH_ADDRESS = '9259 US-158, Stokesdale, NC 27357'

export function trackConversion(event: ConversionEvent): void {
  if (typeof window === 'undefined') return
  const w = window as unknown as { dataLayer?: Record<string, unknown>[] }
  w.dataLayer = w.dataLayer || []
  w.dataLayer.push({ ...event })
}

function cleanText(text: string): string {
  return text.replace(/\s+/g, ' ').trim().slice(0, 80)
}

function videoIdFrom(url: URL): string | undefined {
  if (url.hostname.endsWith('youtu.be')) return url.pathname.slice(1) || undefined
  if (url.hostname.includes('youtube')) {
    return url.searchParams.get('v') || url.pathname.split('/').filter(Boolean).pop()
  }
  return undefined
}

/**
 * Classify a clicked anchor into at most one conversion event.
 * `explicitEvent` comes from a data-analytics-event attribute and wins, so
 * pages can name intent (e.g. Beginning Steps "Message Us" -> /need-help/)
 * that the href alone cannot express.
 */
export function classifyLinkClick(input: {
  href: string
  text: string
  pagePath: string
  explicitEvent?: string | null
}): ConversionEvent | null {
  const { href, pagePath } = input
  const link_text = cleanText(input.text) || undefined
  const lowerText = (input.text || '').toLowerCase()

  if (input.explicitEvent) {
    const event = input.explicitEvent as ConversionEventName
    const base: ConversionEvent = { event, page_path: pagePath, link_text }
    if (event === 'need_help_form') base.form_action = 'open'
    if (event === 'directions_click') base.destination_address = CHURCH_ADDRESS
    return base
  }

  if (href.startsWith('tel:')) {
    return { event: 'call_click', page_path: pagePath, link_text, contact_method: 'phone' }
  }
  if (href.startsWith('sms:')) {
    return { event: 'message_click', page_path: pagePath, link_text, contact_method: 'text' }
  }
  if (href.startsWith('mailto:')) {
    const isPrayer = lowerText.includes('prayer') || href.toLowerCase().includes('prayer')
    return {
      event: isPrayer ? 'prayer_click' : 'message_click',
      page_path: pagePath,
      link_text,
      contact_method: 'email',
    }
  }

  let url: URL
  try {
    url = new URL(href, 'https://anbministries.org')
  } catch {
    return null
  }

  if (
    (url.hostname.includes('google.') && url.pathname.startsWith('/maps')) ||
    url.hostname === 'maps.apple.com' ||
    lowerText.includes('directions')
  ) {
    return {
      event: 'directions_click',
      page_path: pagePath,
      link_text,
      destination_address: CHURCH_ADDRESS,
    }
  }

  if (url.hostname === 'docs.google.com' && url.pathname.includes('/forms/')) {
    return { event: 'need_help_form', page_path: pagePath, link_text, form_action: 'open' }
  }

  if (url.hostname.includes('youtube') || url.hostname.endsWith('youtu.be')) {
    return {
      event: 'watch_click',
      page_path: pagePath,
      link_text,
      video_id: videoIdFrom(url),
      link_url: `${url.origin}${url.pathname}`,
    }
  }

  if (
    lowerText.includes('prayer') &&
    (url.pathname.includes('help') || url.pathname.includes('prayer'))
  ) {
    return { event: 'prayer_click', page_path: pagePath, link_text, contact_method: 'web' }
  }

  return null
}
