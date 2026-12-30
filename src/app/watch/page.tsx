import SiteHeader from '@/components/church-site/SiteHeader'
import { pageMetadata } from '@/lib/pageMetadata'

export const metadata = pageMetadata({
  title: 'Watch',
  description: 'Watch the latest Sunday teaching from A New Beginning Triad Church of Faith.',
  path: '/watch',
})

export default function WatchPage() {
  return (
    <>
      <SiteHeader />
      <main style={{ maxWidth: 960, margin: '0 auto', padding: '2rem 1rem 4rem' }}>
        <h1>Watch</h1>
        <p>
          Watch this week&apos;s teaching, listen on the podcast, or read the transcript — whichever
          fits your day. Then join us Sundays at 10:45 a.m. and Tuesdays at 11:00 a.m.
        </p>
        <h2>Latest teaching: “Time to Praise God”</h2>
        <p>December 27, 2026 · Pastors James & Lorraine Frazier · Psalm 150:6</p>
        <div style={{ aspectRatio: '16 / 9', width: '100%' }}>
          <iframe
            src="https://www.youtube-nocookie.com/embed/NVlE5Q57kzg"
            title="Time to Praise God — latest teaching"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            style={{ border: 0, height: '100%', width: '100%' }}
          />
        </div>
        <p>
          <a href="https://www.youtube.com/watch?v=NVlE5Q57kzg">Watch on YouTube</a>
          {' · '}
          <a href="../listen/">Listen instead</a>
          {' · '}
          <a href="../#/transcripts/time-to-praise-god">Read transcript</a>
        </p>
      </main>
    </>
  )
}
