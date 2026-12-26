import type { Metadata } from 'next'
import SiteHeader from '@/components/church-site/SiteHeader'

export const metadata: Metadata = {
  title: 'Watch — A New Beginning Triad Church of Faith',
  description: 'Watch the latest Sunday teaching from A New Beginning Triad Church of Faith.',
}

export default function WatchPage() {
  return (
    <>
      <SiteHeader />
      <main style={{ maxWidth: 960, margin: '0 auto', padding: '2rem 1rem 4rem' }}>
        <h1>Watch</h1>
        <p>
          Catch up on the latest teaching from A New Beginning, then join us live Sundays at 10:45
          a.m. and Tuesdays at 11:00 a.m.
        </p>
        <h2>Latest teaching: “A Touch From The Lord”</h2>
        <p>December 20, 2026 · Pastor Lorraine Frazier · Matthew 11:28–29</p>
        <div style={{ aspectRatio: '16 / 9', width: '100%' }}>
          <iframe
            src="https://www.youtube-nocookie.com/embed/ThpBu7dalC0"
            title="A Touch From The Lord — latest teaching"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            style={{ border: 0, height: '100%', width: '100%' }}
          />
        </div>
        <p>
          <a href="https://www.youtube.com/watch?v=ThpBu7dalC0">Watch on YouTube</a>
          {' · '}
          <a href="../#/transcripts/a-touch-from-the-lord">Read the transcript</a>
          {' · '}
          <a href="../listen/">Listen instead</a>
        </p>
      </main>
    </>
  )
}
