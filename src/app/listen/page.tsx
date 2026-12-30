import SiteHeader from '@/components/church-site/SiteHeader'
import {
  ServiceChips,
  TeachingHero,
  VisitNextStep,
} from '@/components/church-site/BrandedTeachingPage'
import { assetPath } from '@/lib/assetPath'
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
      <main className="anb-tp" id="main-content">
        <TeachingHero
          kicker="Latest Teaching • Watch · Listen · Read"
          title="Listen"
          lead="Hear the Word taught plain, so you can live it every day — at home, on the road, or wherever you listen."
        >
          <ServiceChips />
        </TeachingHero>
        <div className="anb-tp-wrap anb-tp-main">
          <section className="anb-tp-card" aria-label="Latest teaching">
            <p className="anb-tp-kicker">Latest Teaching</p>
            <h2>“Time to Praise God”</h2>
            <p className="anb-tp-meta">
              December 27, 2026 · Pastors James &amp; Lorraine Frazier · Psalm 150:6
            </p>
            <p>
              Listen to this week’s teaching on Spotify or Apple Podcasts, watch it on YouTube, or
              read the transcript — whichever fits your day.
            </p>
            <div className="anb-tp-actions">
              <a
                className="anb-tp-btn anb-tp-btn-blue"
                href="https://open.spotify.com/episode/53oZugkWauVxNX0lPlXJmd"
                target="_blank"
                rel="noopener noreferrer"
              >
                🎧 Listen on Spotify
              </a>
              <a
                className="anb-tp-btn anb-tp-btn-cream"
                href="https://podcasts.apple.com/us/podcast/id6838581861"
                target="_blank"
                rel="noopener noreferrer"
              >
                🍎 Apple Podcasts
              </a>
              <a
                className="anb-tp-btn anb-tp-btn-outline"
                href="https://www.youtube.com/watch?v=NVlE5Q57kzg"
                target="_blank"
                rel="noopener noreferrer"
              >
                ▶ Watch on YouTube
              </a>
              <a
                className="anb-tp-btn anb-tp-btn-outline"
                href={assetPath('/#/transcripts/time-to-praise-god')}
              >
                📖 Read Transcript
              </a>
              <a
                className="anb-tp-btn anb-tp-btn-outline"
                href="https://open.spotify.com/show/4ukyY0CpcwB1Xx8NeRyAWh"
                target="_blank"
                rel="noopener noreferrer"
              >
                All Teachings on Spotify
              </a>
            </div>
          </section>
          <section className="anb-tp-card" aria-label="Hey! Let’s Talk podcast">
            <p className="anb-tp-kicker">Podcast</p>
            <h2>Hey! Let’s Talk</h2>
            <p>
              “Hey! Let’s Talk” is a guest-conversation podcast with Pastors James &amp; Lorraine
              Frazier — real talk about faith, family, and everyday life.
            </p>
            <div className="anb-tp-actions">
              <a
                className="anb-tp-btn anb-tp-btn-blue"
                href="https://open.spotify.com/show/7AclQK9BetoUKBh9BVhML4"
                target="_blank"
                rel="noopener noreferrer"
              >
                🎧 Listen on Spotify
              </a>
              <a
                className="anb-tp-btn anb-tp-btn-cream"
                href="https://podcasts.apple.com/us/podcast/id1583578740"
                target="_blank"
                rel="noopener noreferrer"
              >
                🍎 Apple Podcasts
              </a>
            </div>
          </section>
          <VisitNextStep />
        </div>
      </main>
    </>
  )
}
