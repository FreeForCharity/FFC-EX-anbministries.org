import SiteHeader from '@/components/church-site/SiteHeader'
import { pageMetadata } from '@/lib/pageMetadata'

export const metadata = pageMetadata({
  title: 'Listen',
  description: 'Listen to teaching and Hey! Let’s Talk from A New Beginning.',
  path: '/listen',
})

export default function ListenPage() {
  return (
    <>
      <SiteHeader />
      <main style={{ maxWidth: 960, margin: '0 auto', padding: '2rem 1rem 4rem' }}>
        <h1>Listen</h1>
        <p>
          Hear the Word taught plain, so you can live it every day — at home, on the road, or
          wherever you listen.
        </p>
        <h2>Latest teaching: “Time to Praise God”</h2>
        <p>December 27, 2026 · Pastors James &amp; Lorraine Frazier · Psalm 150:6</p>
        <p>
          <a href="https://open.spotify.com/episode/53oZugkWauVxNX0lPlXJmd">Spotify</a>
          {' · '}
          <a href="https://open.spotify.com/show/4ukyY0CpcwB1Xx8NeRyAWh">Spotify show</a>
          {' · '}
          <a href="https://podcasts.apple.com/us/podcast/a-new-beginning/id1880818248">Apple</a>
          {' · '}
          <a href="../watch/">Watch instead</a>
        </p>
        <h2>Hey! Let’s Talk</h2>
        <p>
          “Hey! Let’s Talk” is our daily weekday devotional and encouragement for men and women of
          all ages. Join us live Monday–Friday, 8:45–9:30 a.m.
        </p>
        <p>
          <a href="https://open.spotify.com/show/033J2y8q3yU7c6j7H7yB0q">Spotify</a>
          {' · '}
          <a href="https://podcasts.apple.com/us/podcast/a-new-beginning/id1880818248">Apple</a>
        </p>
      </main>
    </>
  )
}
