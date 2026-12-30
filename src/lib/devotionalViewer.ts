// Devotional viewer wiring for the hash-routed church site.
//
// TODAY rule (Justin, Dec 30, 2026): the TODAY badge shows only when a
// devotional's actual date is today in Eastern Time. It must appear on the
// current week (home page and Devotionals page) and never on a past week
// just because the weekday matches. The legacy archive script in content.ts
// labelled the archive day tabs by weekday alone, so a past Wednesday showed
// "Today" on a Wednesday; that label is stripped here and replaced by the
// date-exact badge on the current-week tabs.

export function todayInEasternTime(now: Date = new Date()): string {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/New_York',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(now)
  const part = (type: string) => parts.find((entry) => entry.type === type)?.value ?? ''
  return `${part('year')}-${part('month')}-${part('day')}`
}

function stripLegacyTodayLabels(root: ParentNode) {
  root.querySelectorAll('.today-label').forEach((label) => label.remove())
  root.querySelectorAll('.is-today').forEach((tab) => {
    tab.classList.remove('is-today')
    const ariaLabel = tab.getAttribute('aria-label')
    if (ariaLabel) tab.setAttribute('aria-label', ariaLabel.replace(/\s*—\s*today$/i, ''))
  })
}

function wireDevotionalSections(root: ParentNode, todayIso: string) {
  root.querySelectorAll('.anb-devo').forEach((section) => {
    const selectDay = (day: string) => {
      section.querySelectorAll('[data-devo-tab]').forEach((tab) => {
        const active = (tab as HTMLElement).dataset.devoTab === day
        tab.classList.toggle('active', active)
        tab.setAttribute('aria-pressed', String(active))
      })
      section.querySelectorAll('[data-devo-day]').forEach((card) => {
        ;(card as HTMLElement).hidden = (card as HTMLElement).dataset.devoDay !== day
      })
    }
    section
      .querySelectorAll('[data-devo-tab]')
      .forEach((tab) =>
        tab.addEventListener('click', () =>
          selectDay((tab as HTMLElement).dataset.devoTab || 'sat')
        )
      )
    const todayCard = section.querySelector(`[data-devo-date="${todayIso}"]`) as HTMLElement | null
    if (todayCard?.dataset.devoDay) {
      selectDay(todayCard.dataset.devoDay)
      const todayTab = section.querySelector(
        `[data-devo-tab="${todayCard.dataset.devoDay}"]`
      ) as HTMLElement | null
      if (todayTab && !todayTab.querySelector('.anb-today-badge')) {
        const label = (todayTab.textContent || '').replace(/\s+/g, ' ').trim()
        const badge = document.createElement('span')
        badge.className = 'anb-today-badge'
        badge.textContent = 'TODAY'
        todayTab.appendChild(badge)
        if (label) todayTab.setAttribute('aria-label', `${label} — today`)
      }
    }
  })
}

// Past weeks, easiest viewer (Justin, Dec 30, 2026): one dropdown to choose
// the week, then the day buttons for that week. The current week stays in
// the main area above (with the Past Devotionals top link and bottom button
// from PR #92); this picker covers the Dec 21–26 section plus the older
// archive weeks that used to be a row of week tab buttons.
function buildPastWeekDropdown(root: ParentNode) {
  if (root.querySelector('.anb-week-picker')) return
  const weekTabs = root.querySelector('#weekTabs') as HTMLElement | null
  const archiveDayTabs = root.querySelector('#archiveDayTabs') as HTMLElement | null
  const panels = Array.from(root.querySelectorAll('[data-week-panel]')) as HTMLElement[]
  const recentPast = Array.from(root.querySelectorAll('.anb-devo')).find((section) =>
    (section.querySelector('h2')?.textContent || '').includes('Dec 21')
  ) as HTMLElement | undefined
  if (!weekTabs || !archiveDayTabs || !panels.length || !recentPast?.parentNode) return

  const weekButtons = Array.from(weekTabs.querySelectorAll('button')) as HTMLButtonElement[]
  const options = [
    { value: 'recent-past', label: 'Week of Dec 21 – 26, 2026' },
    ...weekButtons.map((button, index) => ({
      value: `archive-${index}`,
      label: (button.textContent || '').replace(/\s+/g, ' ').trim(),
    })),
  ]

  const picker = document.createElement('div')
  picker.className = 'anb-week-picker'
  const label = document.createElement('label')
  label.htmlFor = 'anb-week-select'
  label.textContent = 'Choose a past week'
  const select = document.createElement('select')
  select.id = 'anb-week-select'
  select.setAttribute('aria-label', 'Choose a past week of devotionals')
  options.forEach((option) => {
    const element = document.createElement('option')
    element.value = option.value
    element.textContent = option.label
    select.appendChild(element)
  })
  const hint = document.createElement('p')
  hint.textContent = 'Then tap a day below to read that day’s devotional.'
  picker.append(label, select, hint)
  recentPast.parentNode.insertBefore(picker, recentPast)

  const applyWeek = (value: string) => {
    const archiveIndex = value.startsWith('archive-') ? Number(value.slice(8)) : -1
    if (archiveIndex >= 0) weekButtons[archiveIndex]?.click()
    recentPast.hidden = value !== 'recent-past'
    panels.forEach((panel, index) => {
      panel.hidden = index !== archiveIndex
    })
    archiveDayTabs.hidden = archiveIndex < 0
  }
  select.addEventListener('change', () => applyWeek(select.value))
  weekTabs.hidden = true
  applyWeek('recent-past')
}

// "Tap any page image to see it full size" must be true for every
// devotional page image (Justin, Dec 30, 2026: tapping did nothing on his
// phone). Current/past-week cards are linked in the markup and older
// archive cards link theirs in content.ts; this wraps anything left bare
// so no devotional image can silently stay untappable.
function wrapDevotionalImages(root: ParentNode) {
  root
    .querySelectorAll('.anb-devo article img, [data-week-panel] .day-card img, #devPageImg')
    .forEach((node) => {
      const img = node as HTMLImageElement
      const existing = img.closest('a')
      if (existing) {
        if (!existing.target) existing.target = '_blank'
        if (!existing.rel) existing.rel = 'noopener noreferrer'
        return
      }
      const src = img.getAttribute('src')
      if (!src) return
      const link = document.createElement('a')
      link.className = 'anb-devo-img-link'
      link.href = src
      link.target = '_blank'
      link.rel = 'noopener noreferrer'
      link.setAttribute('aria-label', `View ${img.alt || 'devotional page'} full size`)
      img.parentNode?.insertBefore(link, img)
      link.appendChild(img)
    })
}

export function initDevotionalViewer(root: ParentNode, todayIso: string = todayInEasternTime()) {
  wrapDevotionalImages(root)
  stripLegacyTodayLabels(root)
  wireDevotionalSections(root, todayIso)
  buildPastWeekDropdown(root)
}
