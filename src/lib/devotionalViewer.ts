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
        existing.removeAttribute('target')
        existing.classList.add('anb-devo-img-link')
        return
      }
      const src = img.getAttribute('src')
      if (!src) return
      const link = document.createElement('a')
      link.className = 'anb-devo-img-link'
      link.href = src
      link.setAttribute('aria-label', `View ${img.alt || 'devotional page'} full size`)
      img.parentNode?.insertBefore(link, img)
      link.appendChild(img)
    })
}

// In-page lightbox (Justin, Dec 31, 2026): tapping a devotional image
// opened the raw image with no way back, and the phone back button
// minimized the whole site. The image now opens over the page with a
// clear Close button; opening pushes a history entry so the phone back
// button closes the image and returns to the page instead.
let lightboxOpen = false
function openDevotionalLightbox(src: string, alt: string) {
  if (lightboxOpen) return
  lightboxOpen = true
  const overlay = document.createElement('div')
  overlay.className = 'anb-devo-lightbox'
  overlay.setAttribute('role', 'dialog')
  overlay.setAttribute('aria-modal', 'true')
  overlay.setAttribute('aria-label', alt || 'Devotional page full size')
  overlay.style.cssText =
    'position:fixed;inset:0;z-index:9999;background:rgba(8,18,38,.96);display:flex;flex-direction:column;align-items:center;padding:12px;box-sizing:border-box'
  const close = document.createElement('button')
  close.type = 'button'
  close.className = 'anb-devo-lightbox-close'
  close.textContent = '\u2190 Back to devotional'
  close.style.cssText =
    'align-self:flex-start;min-height:48px;padding:12px 20px;margin-bottom:12px;border:0;border-radius:999px;background:#fff;color:#102a4c;font-size:17px;font-weight:800;cursor:pointer'
  const img = document.createElement('img')
  img.src = src
  img.alt = alt
  img.style.cssText = 'max-width:100%;max-height:calc(100dvh - 96px);object-fit:contain'
  overlay.append(close, img)
  document.body.appendChild(overlay)
  const prevOverflow = document.body.style.overflow
  const prevFocus = document.activeElement as HTMLElement | null
  document.body.style.overflow = 'hidden'
  history.pushState({ anbDevoLightbox: true }, '')
  const cleanup = () => {
    overlay.remove()
    document.body.style.overflow = prevOverflow
    lightboxOpen = false
    window.removeEventListener('popstate', onPop)
    document.removeEventListener('keydown', onKey)
    prevFocus?.focus?.()
  }
  const onPop = () => cleanup()
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'Escape') history.back()
  }
  window.addEventListener('popstate', onPop)
  document.addEventListener('keydown', onKey)
  close.addEventListener('click', () => history.back())
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) history.back()
  })
  close.focus()
}
function wireDevotionalLightbox(root: ParentNode) {
  root.querySelectorAll('.anb-devo-img-link').forEach((node) => {
    const link = node as HTMLAnchorElement
    if (link.dataset.lightboxWired) return
    link.dataset.lightboxWired = '1'
    link.addEventListener('click', (e) => {
      e.preventDefault()
      const img = link.querySelector('img')
      openDevotionalLightbox(link.href, img?.alt || '')
    })
  })
}

export function initDevotionalViewer(root: ParentNode, todayIso: string = todayInEasternTime()) {
  wrapDevotionalImages(root)
  wireDevotionalLightbox(root)
  stripLegacyTodayLabels(root)
  wireDevotionalSections(root, todayIso)
  buildPastWeekDropdown(root)
}
