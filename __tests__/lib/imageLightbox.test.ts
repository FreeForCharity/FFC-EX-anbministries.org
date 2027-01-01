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

  it('opens coloring image in-page with Back, Download, Print', () => {
    initImageLightbox(document)
    ;(document.querySelector('.color-entry .thumb') as HTMLElement).click()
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

describe('image lightbox controls', () => {
  beforeEach(() => {
    document.head.innerHTML = ''
    document.body.innerHTML =
      '<article class="color-entry"><div class="thumb"><img src="/church-assets/coloring-matthew-11-28.png" alt="Coloring page"></div></article>' +
      '<a class="anb-lb-open" href="/church-assets/coloring-luke-1-37.jpg">Open Full Size</a>'
    window.history.pushState = jest.fn()
    window.history.back = jest.fn()
    window.print = jest.fn()
  })

  it('Back button closes and returns history', () => {
    initImageLightbox(document)
    ;(document.querySelector('.color-entry .thumb') as HTMLElement).click()
    ;(document.querySelector('.anb-lb-close') as HTMLElement).click()
    expect((document.querySelector('.anb-lightbox') as HTMLElement).hidden).toBe(true)
    expect(window.history.back).toHaveBeenCalled()
  })

  it('Escape and backdrop close; print button prints', () => {
    initImageLightbox(document)
    const thumb = document.querySelector('.color-entry .thumb') as HTMLElement
    thumb.click()
    ;(document.querySelector('.anb-lb-print') as HTMLElement).click()
    expect(window.print).toHaveBeenCalled()
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
    expect((document.querySelector('.anb-lightbox') as HTMLElement).hidden).toBe(true)
    thumb.click()
    const overlay = document.querySelector('.anb-lightbox') as HTMLElement
    overlay.dispatchEvent(new MouseEvent('click', { bubbles: true }))
    expect(overlay.hidden).toBe(true)
  })

  it('anchor without img and keyboard Enter open viewer; re-init is safe', () => {
    initImageLightbox(document)
    initImageLightbox(document)
    const anchor = document.querySelector('a.anb-lb-open') as HTMLElement
    anchor.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }))
    const overlay = document.querySelector('.anb-lightbox') as HTMLElement
    expect(overlay.hidden).toBe(false)
    expect(overlay.querySelector('img')?.getAttribute('src')).toContain('coloring-luke-1-37')
  })
})

describe('image lightbox focus', () => {
  it('Tab cycles within viewer and close restores focus to opener', () => {
    document.head.innerHTML = ''
    document.body.innerHTML =
      '<article class="color-entry"><div class="thumb"><img src="/church-assets/coloring-matthew-11-28.png" alt="Coloring page"></div></article>'
    window.history.pushState = jest.fn()
    window.history.back = jest.fn()
    initImageLightbox(document)
    const thumb = document.querySelector('.color-entry .thumb') as HTMLElement
    thumb.click()
    const close = document.querySelector('.anb-lb-close') as HTMLElement
    const print = document.querySelector('.anb-lb-print') as HTMLElement
    print.focus()
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Tab', bubbles: true }))
    expect(document.activeElement).toBe(close)
    document.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Tab', shiftKey: true, bubbles: true })
    )
    expect(document.activeElement).toBe(print)
    close.click()
    expect(document.activeElement).toBe(thumb)
  })
})

describe('image lightbox Did You Know images', () => {
  it('tapping a .dyk-img opens it full size in-page and back closes', () => {
    document.head.innerHTML = ''
    document.body.innerHTML =
      '<article class="dyk-card"><img class="dyk-img" src="/church-assets/did-you-know-anniversary.jpg" alt="33 Years of Faithful Pastoring"></article>'
    window.history.pushState = jest.fn()
    window.history.back = jest.fn()
    initImageLightbox(document)
    const img = document.querySelector('.dyk-img') as HTMLElement
    expect(img.getAttribute('role')).toBe('button')
    img.click()
    const overlay = document.querySelector('.anb-lightbox') as HTMLElement
    expect(overlay.hidden).toBe(false)
    expect(overlay.querySelector('img')?.getAttribute('src')).toContain(
      'did-you-know-anniversary.jpg'
    )
    window.dispatchEvent(new PopStateEvent('popstate'))
    expect(overlay.hidden).toBe(true)
  })
})
