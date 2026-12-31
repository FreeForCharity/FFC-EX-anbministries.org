import React from 'react'
import { fireEvent, render, screen } from '@testing-library/react'
import ListenPage from '@/app/listen/page'
import WatchPage from '@/app/watch/page'
import { initDevotionalViewer, todayInEasternTime } from '@/lib/devotionalViewer'

describe('branded Watch page', () => {
  it('shows the latest teaching with thumbnail fallback, nocookie embed, and buttons', () => {
    render(<WatchPage />)
    expect(screen.getByRole('heading', { name: 'Watch' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /Time to Praise God/ })).toBeInTheDocument()
    expect(screen.getByText(/Watch · Listen · Read/)).toBeInTheDocument()

    const thumbnail = screen.getByAltText(/YouTube preview for the latest teaching/)
    expect(thumbnail).toHaveAttribute('src', 'https://i.ytimg.com/vi/NVlE5Q57kzg/hqdefault.jpg')
    expect(thumbnail).toHaveAttribute('referrerpolicy', 'no-referrer')
    fireEvent.error(thumbnail)
    expect(thumbnail).toHaveAttribute('src', '/church-assets/pastors.jpg')

    fireEvent.click(screen.getByRole('button', { name: /Play Time to Praise God/ }))
    expect(screen.getByTitle('Time to Praise God — latest teaching')).toHaveAttribute(
      'src',
      'https://www.youtube-nocookie.com/embed/NVlE5Q57kzg?autoplay=1&rel=0'
    )
    expect(screen.getByRole('link', { name: /Watch on YouTube/ })).toHaveAttribute(
      'href',
      'https://www.youtube.com/watch?v=NVlE5Q57kzg'
    )
    expect(screen.getByRole('link', { name: /Listen Podcast/ })).toHaveAttribute('href', '/listen/')
    expect(screen.getByRole('link', { name: /Read Transcript/ })).toHaveAttribute(
      'href',
      '/#/transcripts/time-to-praise-god'
    )
  })
})

describe('branded Listen page', () => {
  it('shows Spotify and Apple buttons for the teaching and Hey! Let’s Talk', () => {
    render(<ListenPage />)
    expect(screen.getByRole('heading', { name: 'Listen' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /Time to Praise God/ })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Hey! Let’s Talk' })).toBeInTheDocument()
    const hrefs = screen.getAllByRole('link').map((link) => link.getAttribute('href'))
    expect(hrefs).toContain('https://open.spotify.com/episode/53oZugkWauVxNX0lPlXJmd')
    expect(hrefs).toContain('https://open.spotify.com/show/4ukyY0CpcwB1Xx8NeRyAWh')
    expect(hrefs).toContain('https://podcasts.apple.com/us/podcast/id6838581861')
    expect(hrefs).toContain('https://open.spotify.com/show/7AclQK9BetoUKBh9BVhML4')
    expect(hrefs).toContain('https://podcasts.apple.com/us/podcast/id1583578740')
    expect(screen.getByRole('link', { name: /Watch on YouTube/ })).toHaveAttribute(
      'href',
      'https://www.youtube.com/watch?v=NVlE5Q57kzg'
    )
    expect(screen.getByRole('link', { name: /Read Transcript/ })).toHaveAttribute(
      'href',
      '/#/transcripts/time-to-praise-god'
    )
  })
})

describe('devotional TODAY logic', () => {
  it('uses the Eastern Time date, not UTC or the visitor timezone', () => {
    // 04:30 UTC on Jan 1 is still 11:30 p.m. Dec 31 in Stokesdale.
    expect(todayInEasternTime(new Date('2027-01-01T04:30:00Z'))).toBe('2026-12-31')
    expect(todayInEasternTime(new Date('2027-01-01T05:30:00Z'))).toBe('2027-01-01')
    expect(todayInEasternTime(new Date('2026-12-30T18:00:00Z'))).toBe('2026-12-30')
  })

  it('badges only the current-week day matching today and builds the week dropdown', () => {
    document.body.innerHTML = `
      <section class="anb-devo" id="devotionals-current">
        <h2>This Week's Daily Devotionals — Dec 28, 2026 – Jan 2, 2027</h2>
        <div class="day-tabs">
          <button type="button" class="day-tab" data-devo-tab="mon">Monday<span>Dec 28</span></button>
          <button type="button" class="day-tab" data-devo-tab="wed">Wednesday<span>Dec 30</span></button>
        </div>
        <article data-devo-day="mon" data-devo-date="2026-12-28">Monday card</article>
        <article data-devo-day="wed" data-devo-date="2026-12-30" hidden>Wednesday card</article>
      </section>
      <h2 id="past-devotionals">Past Devotionals, Week by Week</h2>
      <section class="anb-devo">
        <h2>Week of Dec 21 – 26, 2026</h2>
        <button type="button" class="day-tab" data-devo-tab="wed">Wednesday<span>Dec 23</span></button>
        <article data-devo-day="wed" data-devo-date="2026-12-23">Dec 23 card</article>
      </section>
      <div class="week-tabs" id="weekTabs">
        <button type="button">Week of Dec 14 – 19, 2026</button>
        <button type="button">Week of Dec 7 – 12, 2026</button>
      </div>
      <div class="day-tabs archive-day-tabs" id="archiveDayTabs">
        <button type="button" class="is-today" aria-label="Wednesday — today">Wed<span class="today-label">Today</span></button>
      </div>
      <div class="week-panel" data-week-panel>Dec 14 week</div>
      <div class="week-panel" data-week-panel hidden>Dec 7 week</div>`

    initDevotionalViewer(document, '2026-12-30')

    // Current week: Wednesday Dec 30 is today, badge + card selected.
    const badges = document.querySelectorAll('.anb-today-badge')
    expect(badges).toHaveLength(1)
    expect(badges[0].textContent).toBe('TODAY')
    expect(badges[0].closest('#devotionals-current')).not.toBeNull()
    expect((document.querySelector('[data-devo-date="2026-12-30"]') as HTMLElement).hidden).toBe(
      false
    )
    // Past weeks: no Today label anywhere, even on Wednesday tabs.
    expect(document.querySelector('.today-label')).toBeNull()
    expect(document.querySelector('.is-today')).toBeNull()

    // Dropdown: Dec 21 week first, then the archive weeks; one week at a time.
    const select = document.querySelector('#anb-week-select') as HTMLSelectElement
    expect(Array.from(select.options).map((option) => option.textContent)).toEqual([
      'Week of Dec 21 – 26, 2026',
      'Week of Dec 14 – 19, 2026',
      'Week of Dec 7 – 12, 2026',
    ])
    const panels = document.querySelectorAll('[data-week-panel]') as NodeListOf<HTMLElement>
    expect(panels[0].hidden).toBe(true)
    expect((document.querySelector('#archiveDayTabs') as HTMLElement).hidden).toBe(true)

    select.value = 'archive-0'
    fireEvent.change(select)
    expect(panels[0].hidden).toBe(false)
    expect(panels[1].hidden).toBe(true)
    expect((document.querySelector('#archiveDayTabs') as HTMLElement).hidden).toBe(false)
    const recentPast = Array.from(document.querySelectorAll('.anb-devo')).find((section) =>
      section.querySelector('h2')?.textContent?.includes('Dec 21')
    ) as HTMLElement
    expect(recentPast.hidden).toBe(true)

    select.value = 'recent-past'
    fireEvent.change(select)
    expect(recentPast.hidden).toBe(false)
    expect(panels[0].hidden).toBe(true)
  })

  it('makes every devotional page image a tappable full-size link', () => {
    document.body.innerHTML = `
      <section class="anb-devo">
        <article><img src="/devotionals/mon_2026-12-28_page.png" alt="Monday, Dec 28 devotional page"></article>
        <article><a href="/devotionals/tue_2026-12-29_page.png"><img src="/devotionals/tue_2026-12-29_page.png" alt="Tuesday, Dec 29 devotional page"></a></article>
      </section>
      <div data-week-panel>
        <article class="day-card"><img src="/church-assets/devotional-2026-12-14.jpg" alt="Monday, Dec 14 devotional page"></article>
      </div>`
    initDevotionalViewer(document, '2026-12-30')
    const links = Array.from(document.querySelectorAll('a')).map((a) => a.getAttribute('href'))
    expect(links).toEqual([
      '/devotionals/mon_2026-12-28_page.png',
      '/devotionals/tue_2026-12-29_page.png',
      '/church-assets/devotional-2026-12-14.jpg',
    ])
    document.querySelectorAll('img').forEach((img) => {
      expect(img.closest('a')).not.toBeNull()
      // Dec 31, 2026: in-page viewer, no new-tab trap
      expect(img.closest('a')?.getAttribute('target')).toBeNull()
    })
  })
})
