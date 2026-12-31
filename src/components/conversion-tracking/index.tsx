'use client'

import { useEffect } from 'react'
import { classifyLinkClick, trackConversion } from '@/lib/analytics-events'

// One delegated click listener for the whole site (standalone routes and the
// hash-routed ChurchSite pages alike), so every call / directions / prayer /
// message / form / watch action emits exactly one dataLayer event no matter
// which template rendered the link. Play facades are buttons, not anchors,
// so they are matched by data-analytics-event or the home page's known id.
export default function ConversionTracking() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null
      if (!target) return
      const pagePath = window.location.pathname + window.location.hash

      const tagged = target.closest<HTMLElement>('[data-analytics-event]')
      if (tagged && tagged.tagName !== 'A') {
        const event = tagged.dataset.analyticsEvent
        if (event === 'video_play' || event === 'watch_click') {
          trackConversion({
            event: 'watch_click',
            page_path: pagePath,
            video_id: tagged.dataset.videoId,
            video_title: tagged.dataset.videoTitle,
          })
          trackConversion({
            event: 'video_play',
            page_path: pagePath,
            video_id: tagged.dataset.videoId,
            video_title: tagged.dataset.videoTitle,
          })
        }
        return
      }

      if (target.closest('#playLatestVideo')) {
        trackConversion({ event: 'watch_click', page_path: pagePath, video_id: 'NVlE5Q57kzg' })
        trackConversion({ event: 'video_play', page_path: pagePath, video_id: 'NVlE5Q57kzg' })
        return
      }

      const anchor = target.closest<HTMLAnchorElement>('a[href]')
      if (!anchor) return
      const classified = classifyLinkClick({
        href: anchor.getAttribute('href') || '',
        text: anchor.textContent || anchor.getAttribute('aria-label') || '',
        pagePath,
        explicitEvent: anchor.dataset.analyticsEvent,
      })
      if (classified) trackConversion(classified)
    }
    document.addEventListener('click', onClick, true)
    return () => document.removeEventListener('click', onClick, true)
  }, [])
  return null
}
