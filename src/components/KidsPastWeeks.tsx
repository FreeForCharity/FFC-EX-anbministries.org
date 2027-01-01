'use client'

// Past Kids coloring weeks in a dropdown so the page never becomes an
// endless scroll (Justin, Dec 31, 2026). No story backfill for old
// coloring-only weeks. Selected image opens in the same in-page viewer
// (Back / Download / Print, phone back closes the viewer).
import { useState } from 'react'
import { assetPath } from '@/lib/assetPath'
import { openLightbox } from '@/lib/imageLightbox'

const PAST_WEEKS = [
  {
    id: '2026-12-20',
    label: 'Dec 20, 2026 — A Touch From The Lord — Matthew 11:28',
    src: '/church-assets/coloring-matthew-11-28.png',
    alt: 'Coloring page: A Touch From The Lord — Matthew 11:28',
  },
  {
    id: '2026-12-14',
    label: 'Dec 14, 2026 — I Will Do God’s Will — Matthew 7:21',
    src: '/church-assets/coloring-matthew-7-21.jpg',
    alt: 'Coloring page: I Will Do God’s Will — Matthew 7:21',
  },
  {
    id: '2026-12-07',
    label: 'Dec 7, 2026 — With God Nothing Shall Be Impossible — Luke 1:37',
    src: '/church-assets/coloring-luke-1-37.jpg',
    alt: 'Coloring page: With God Nothing Shall Be Impossible — Luke 1:37',
  },
  {
    id: '2026-11-30',
    label: 'Nov 30, 2026 — God Gives Us Good Things Every Day — Psalm 68:19',
    src: '/church-assets/coloring-psalm-68-19.jpg',
    alt: 'Coloring page: God Gives Us Good Things Every Day — Psalm 68:19',
  },
]

export default function KidsPastWeeks() {
  const [selectedId, setSelectedId] = useState('')
  const selected = PAST_WEEKS.find((week) => week.id === selectedId)

  return (
    <section className="anb-kids-card">
      <div className="anb-kids-label">Past weeks</div>
      <h2>Choose a past week</h2>
      <p>
        Older coloring pages stay here in a dropdown, so this page does not become an endless
        scroll.
      </p>
      <label htmlFor="kids-past-week" className="anb-kids-label">
        Past coloring pages
      </label>
      <select
        id="kids-past-week"
        aria-label="Choose a past week"
        value={selectedId}
        onChange={(event) => setSelectedId(event.target.value)}
        style={{
          width: '100%',
          fontSize: 18,
          padding: 15,
          borderRadius: 14,
          border: '2px solid #0077b6',
          background: '#fff',
          marginTop: 8,
        }}
      >
        <option value="">Choose a past week…</option>
        {PAST_WEEKS.map((week) => (
          <option key={week.id} value={week.id}>
            {week.label}
          </option>
        ))}
      </select>
      {selected ? (
        <div style={{ marginTop: 18 }}>
          <p>
            <strong>{selected.label}</strong>
          </p>
          <img
            src={assetPath(selected.src)}
            alt={selected.alt}
            style={{
              width: '100%',
              maxWidth: 640,
              height: 'auto',
              display: 'block',
              border: '1px solid #e5dcc8',
              borderRadius: 14,
              background: '#fff',
              cursor: 'zoom-in',
            }}
            onClick={(event) =>
              openLightbox(assetPath(selected.src), selected.alt, document, event.currentTarget)
            }
          />
          <p style={{ marginTop: 12 }}>
            <button
              type="button"
              className="anb-kids-btn"
              style={{ border: 0, cursor: 'pointer', font: 'inherit' }}
              onClick={(event) =>
                openLightbox(assetPath(selected.src), selected.alt, document, event.currentTarget)
              }
            >
              Open Full Size / Print
            </button>
            <a
              className="anb-kids-btn gold"
              href={assetPath(selected.src)}
              download={selected.src.split('/').pop()}
            >
              ⬇ Download &amp; Print
            </a>
          </p>
          <p className="anb-kids-small">
            Tap the picture to view it full-size. Past coloring pages have no story backfill.
          </p>
        </div>
      ) : (
        <p className="anb-kids-small" style={{ marginTop: 14 }}>
          Pick a week and its coloring page will show here, ready to view, download, and print.
        </p>
      )}
    </section>
  )
}
