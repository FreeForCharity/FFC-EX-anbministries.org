import { initDevotionalViewer } from '@/lib/devotionalViewer'

describe('devotional image lightbox', () => {
  it('opens in-page with Back button and phone back closes it', async () => {
    document.body.innerHTML = `<section class="anb-devo"><article><a href="/devotionals/thu_page.png" target="_blank"><img src="/devotionals/thu_page.png" alt="Thursday devotional page"></a></article></section>`
    initDevotionalViewer(document, '2026-12-31')
    const link = document.querySelector('.anb-devo-img-link') as HTMLAnchorElement
    expect(link).not.toBeNull()
    expect(link.target).toBe('')
    link.click()
    const box = document.querySelector('.anb-devo-lightbox')
    expect(box).not.toBeNull()
    expect(box?.querySelector('img')?.getAttribute('src')).toContain('thu_page.png')
    expect(document.querySelector('.anb-devo-lightbox-close')?.textContent).toContain(
      'Back to devotional'
    )
    expect(history.state?.anbDevoLightbox).toBe(true)
    history.back()
    await new Promise((r) => setTimeout(r, 50))
    expect(document.querySelector('.anb-devo-lightbox')).toBeNull()
  })
})
