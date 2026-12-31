'use client'

import { useState } from 'react'
import { assetPath } from '@/lib/assetPath'

// Tap-to-play facade for the Nov 29, 2026 salvation segment (43:10-44:09).
// Nothing loads from YouTube until the visitor taps; then the
// youtube-nocookie embed replaces the facade. No autoplay on page load.
export default function BeginningStepsVideo() {
  const [playing, setPlaying] = useState(false)

  if (playing) {
    return (
      <iframe
        title="How to receive Jesus — Romans 10:9"
        src="https://www.youtube-nocookie.com/embed/vVSnNwK9XoQ?start=2590&end=2649&rel=0&autoplay=1"
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        style={{ width: '100%', aspectRatio: '16 / 9', border: 0, display: 'block' }}
      />
    )
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      data-analytics-event="video_play"
      data-video-id="vVSnNwK9XoQ"
      data-video-title="How to receive Jesus — Romans 10:9"
      aria-label="Play video: How to receive Jesus — Romans 10:9"
      style={{
        position: 'relative',
        display: 'block',
        width: '100%',
        padding: 0,
        border: 0,
        background: 'none',
        cursor: 'pointer',
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={assetPath('/church-assets/pastors.jpg')}
        alt="Pastors James and Lorraine Frazier teaching"
        style={{ width: '100%', display: 'block', aspectRatio: '16 / 9', objectFit: 'cover' }}
      />
      <span
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'rgba(0,74,130,.35)',
          color: '#fff',
        }}
      >
        <span
          aria-hidden="true"
          style={{
            width: 78,
            height: 78,
            borderRadius: '50%',
            background: '#fff',
            color: '#004a82',
            fontSize: 32,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            paddingLeft: 6,
            boxShadow: '0 6px 20px rgba(0,0,0,.4)',
          }}
        >
          ▶
        </span>
        <strong style={{ marginTop: 12, fontSize: 18, textShadow: '0 2px 8px rgba(0,0,0,.7)' }}>
          How to receive Jesus — Romans 10:9
        </strong>
      </span>
    </button>
  )
}
