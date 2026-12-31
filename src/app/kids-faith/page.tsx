// PROPOSED — preview only, parents approve wording before live. A3 Kids Faith.
// Social matching story page: story/verse match this week's coloring page
// (Psalm 150:6, Jonah — Dec 27, 2026 teaching "Time to Praise God").
// Parent-facing only. NO forms, NO chat, NO child data collected.
import Link from 'next/link'
import SiteHeader from '@/components/church-site/SiteHeader'
import ImageLightboxInit from '@/components/ImageLightboxInit'
import { assetPath } from '@/lib/assetPath'
import { pageMetadata } from '@/lib/pageMetadata'

export const metadata = pageMetadata({
  title: 'Kids Faith Corner',
  description:
    'For parents and grandparents to share: a weekly coloring page, Bible story, verse and simple prayer from A New Beginning Triad Church of Faith.',
  path: '/kids-faith',
})

export default function KidsFaithPage() {
  return (
    <>
      <SiteHeader />
      <ImageLightboxInit />
      <main
        id="main-content"
        style={{ maxWidth: 820, margin: '0 auto', padding: '2rem 1rem 4rem' }}
      >
        <h1>Kids Faith Corner</h1>
        <p>
          <strong>Pastors James &amp; Lorraine Frazier</strong>
        </p>
        <p>
          Welcome, families! This page is for parents, grandparents, and caregivers to share with
          the children in their lives — a coloring page, a Bible story, and a simple prayer each
          week. Sit together, read together, and talk about what God is saying.
        </p>
        <h2>This Week’s Coloring Page</h2>
        {/* Verify image renders inline phone + desktop at build. */}
        <img
          src={assetPath('/coloring_psalm-150-6.jpg')}
          alt="Coloring page: Let every thing that hath breath praise the LORD — Psalm 150:6"
          className="anb-lb-open"
          style={{ width: '100%', maxWidth: 640, height: 'auto', display: 'block' }}
        />
        <p style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          <a href={assetPath('/coloring_psalm-150-6.jpg')} download="coloring-psalm-150-6.jpg">
            ⬇ Download &amp; Print
          </a>
          <a href={assetPath('/coloring_psalm-150-6.jpg')} className="anb-lb-open">
            Open Full Size →
          </a>
        </p>
        <p>
          Tap the picture to see it full size. Print it, color it, and put it where your family can
          see it all week. Ask your child: “What is one reason we can praise God today?”
        </p>
        <h2>Bible Story of the Week: Jonah and the Big Fish</h2>
        <p>
          God asked Jonah to go and tell people about Him, but Jonah ran the other way. A big storm
          came, and a big fish swallowed Jonah. Inside the fish, Jonah prayed and thanked God — even
          before he was out. Then God had the fish spit Jonah out on dry land, and Jonah obeyed God.
        </p>
        <p>
          The lesson: God hears us when we pray, even in hard places. We can thank Him before
          everything looks right.
        </p>
        <p>
          <strong>Verse to remember:</strong> “Let every thing that hath breath praise the LORD.
          Praise ye the LORD.” — Psalm 150:6
        </p>
        <p>
          Ask your child: “When can we praise God — only when things are good, or also when things
          are hard?”
        </p>
        <h2>God Loves You</h2>
        <p>
          God made you, God loves you, and God hears you when you pray. You don’t have to carry hard
          things alone — you can talk to God, and you can talk to the grown-ups who love you.
        </p>
        <h2>How to Pray</h2>
        <p>
          <em>
            “Dear God, thank You for loving me. Thank You for my family. Help me to be kind, to
            listen, and to trust You every day. In Jesus’ name, Amen.”
          </em>
        </p>
        <p>
          Parents: there is no perfect way to pray with your child. Short and honest is wonderful.
        </p>
        <h2>Visit With Your Family</h2>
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
