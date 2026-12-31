/**
 * @jest-environment jsdom
 */
import { initImageLightbox, lightboxCss } from '@/lib/imageLightbox'

describe('image lightbox (devotional + coloring, Dec 31 2026)', () => {
  beforeEach(() => {
    document.head.innerHTML = ''
    document.body.innerHTML =
      '<a class="anb-devo-img-link" href="/devotionals/mon.png"><img src="/devotionals/mon.png" alt="Monday page"></a>' +
      '<article class="color-entry"><div class="thumb"><img src="/church-assets/coloring-matthew-11-28.png" alt="Coloring page"></div></article>'
    window.history.pushState = jest.fn()
    window.history.back = jest.fn()
  })

  it('opens devotional image in-page with Back, Download, Print', () => {
    initImageLightbox(document)
    ;(document.querySelector('.anb-devo-img-link') as HTMLElement).click()
    const overlay = document.querySelector('.anb-lightbox') as HTMLElement
    expect(overlay.hidden).toBe(false)
    expect(overlay.textContent).toContain('Back')
    expect(overlay.textContent).toContain('Download')
    expect(overlay.textContent).toContain('Print')
    expect(window.history.pushState).toHaveBeenCalled()
  })

  it('coloring thumbnail is clickable and phone back (popstate) closes', () => {
    initImageLightbox(document)
    ;(document.querySelector('.color-entry .thumb') as HTMLElement).click()
    const overlay = document.querySelector('.anb-lightbox') as HTMLElement
    expect(overlay.hidden).toBe(false)
    window.dispatchEvent(new PopStateEvent('popstate'))
    expect(overlay.hidden).toBe(true)
  })

  it('print CSS fits letter portrait one page', () => {
    expect(lightboxCss).toContain('@page{size:letter portrait;margin:.4in}')
    expect(lightboxCss).toContain('max-height:10.2in')
  })
})
