// PROPOSED — preview only, not applied/published. A2 Beginning Steps.
// Wording = parents-approved draft verbatim. Clip: Nov 29 salvation segment
// (43:10-44:09) embedded from YouTube; no local video asset, no autoplay.
import Link from 'next/link'
import SiteHeader from '@/components/church-site/SiteHeader'
import { pageMetadata } from '@/lib/pageMetadata'

export const metadata = pageMetadata({
  title: 'Beginning Steps of Faith',
  description:
    'Just beginning to believe, or coming back to God? Plain first steps from Pastors James & Lorraine Frazier, Stokesdale, NC.',
  path: '/beginning-steps',
})

export default function BeginningStepsPage() {
  return (
    <>
      <SiteHeader />
      <main
        id="main-content"
        style={{ maxWidth: 820, margin: '0 auto', padding: '2rem 1rem 4rem' }}
      >
        <h1>Beginning Steps of Faith</h1>
        <p>
          <strong>Pastors James &amp; Lorraine Frazier</strong>
        </p>
        <p>
          You don’t have to carry it alone. If you are just beginning to believe, or coming back to
          God after a long time, you are in the right place. In other words, you don’t have to have
          it all together to start. You just have to start.
        </p>

        <h2>Step 1: Believe and Receive</h2>
        <p>
          The Bible says, “That if thou shalt confess with thy mouth the Lord Jesus, and shalt
          believe in thine heart that God hath raised him from the dead, thou shalt be saved.” —
          Romans 10:9 (KJV)
        </p>
        <p>
          In other words, believing in your heart and saying it with your mouth is where new life
          begins. If you are ready, you can pray a simple prayer like this, right where you are:
        </p>
        <p>
          <em>
            “Lord Jesus, I believe You died for me and rose again. I ask You to forgive my sins and
            come into my heart. I receive You as my Lord and Savior. Help me to walk by faith and
            not by sight. Amen.”
          </em>
        </p>
        <iframe
          title="How to receive Jesus — Romans 10:9"
          src="https://www.youtube-nocookie.com/embed/vVSnNwK9XoQ?start=2590&end=2649&rel=0"
          loading="lazy"
          allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          style={{ width: '100%', aspectRatio: '16 / 9', border: 0 }}
        />
        <p>
          <a href="https://www.youtube.com/watch?v=vVSnNwK9XoQ">
            Watch the full teaching, “Bless The Lord”
          </a>
        </p>
        <p>
          If you prayed that prayer, we would love to hear from you — not to pressure you, just to
          rejoice with you and help you take the next step.
        </p>
        <p>
          <Link
            href="/need-help/"
            data-analytics-event="message_click"
            style={{ display: 'inline-block', padding: '14px 22px', minHeight: 48 }}
          >
            Message Us
          </Link>{' '}
          or call <a href="tel:+13364023351">336-402-3351</a>
        </p>

        <h2>Step 2: Talk to God Every Day</h2>
        <p>
          Prayer is simply talking to God and listening for His voice. We seek to rely on the Holy
          Spirit to help us pray, even when we don’t have the words. Join us Tuesdays at 11 a.m.;
          Monday–Saturday 8:30 a.m. prayer is by invitation — call or message us to join.
        </p>
        <h2>Step 3: Feed Your Faith</h2>
        <p>
          <Link href="/devotionals/">Daily devotionals, Monday–Saturday</Link> ·{' '}
          <Link href="/watch/">Watch the weekly teaching</Link> ·{' '}
          <Link href="/listen/">Listen anytime</Link>
        </p>
        <h2>Step 4: Walk by Faith, Not by Sight</h2>
        <p>
          “For we walk by faith, not by sight.” — 2 Corinthians 5:7 (KJV). When it gets hard, don’t
          give up. You don’t have to carry it alone.
        </p>
        <h2>Step 5: Don’t Walk Alone</h2>
        <p>
          Sunday service 10:45 a.m. · Tuesday prayer and teaching 11 a.m.
          <br /> A New Beginning Triad Church of Faith, 9259 US-158, Stokesdale, NC
        </p>
        <p>
          <Link href="/visit/">Plan your visit</Link>
        </p>
        <p>Be blessed, Pastors James &amp; Lorraine Frazier</p>
      </main>
    </>
  )
}
