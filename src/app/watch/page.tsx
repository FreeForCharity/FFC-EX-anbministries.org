import SiteHeader from '@/components/church-site/SiteHeader'
import {
  LatestTeachingVideo,
  ServiceChips,
  TeachingHero,
  VisitNextStep,
} from '@/components/church-site/BrandedTeachingPage'
import { assetPath } from '@/lib/assetPath'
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
      <main className="anb-tp" id="main-content">
        <TeachingHero
          kicker="Latest Teaching • Watch · Listen · Read"
          title="Watch"
          lead="Watch this week’s teaching, listen on the podcast, or read the transcript — whichever fits your day. Then join us Sundays at 10:45 a.m. and Tuesdays at 11:00 a.m."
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
            <LatestTeachingVideo
              videoId="NVlE5Q57kzg"
              title="Time to Praise God — latest teaching"
              thumbnailAlt="Time to Praise God — YouTube preview for the latest teaching, with Pastors James & Lorraine Frazier"
            />
            <div className="anb-tp-actions">
              <a
                className="anb-tp-btn anb-tp-btn-blue"
                href="https://www.youtube.com/watch?v=NVlE5Q57kzg"
                target="_blank"
                rel="noopener noreferrer"
              >
                ▶ Watch on YouTube
              </a>
              <a className="anb-tp-btn anb-tp-btn-cream" href={assetPath('/listen/')}>
                🎧 Listen Instead
              </a>
              <a
                className="anb-tp-btn anb-tp-btn-outline"
                href={assetPath('/#/transcripts/time-to-praise-god')}
              >
                📖 Read Transcript
              </a>
            </div>
          </section>
          <VisitNextStep />
        </div>
      </main>
    </>
  )
}
