// In-page image viewer for devotional pages, coloring pages, and
// Did You Know? images (.dyk-img, so each new monthly entry is wired
// automatically)
// (Justin, Dec 31, 2026): tapping an image must open it full size INSIDE
// the site with a clear Close/Back button, and the phone back button must
// close the viewer — not leave/minimize the website. Coloring images get
// the same viewer plus Download and Print (letter-portrait one-page fit),
// consistent with the Download & Print buttons that stay on the page.

export const lightboxCss = `
.anb-lightbox{position:fixed;inset:0;z-index:200;background:rgba(6,18,32,.96);display:flex;flex-direction:column;align-items:center;padding:12px;box-sizing:border-box}
.anb-lightbox[hidden]{display:none}
.anb-lightbox-bar{width:100%;max-width:820px;display:flex;gap:8px;justify-content:space-between;align-items:center;margin:0 0 10px}
.anb-lightbox-bar .anb-lb-actions{display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end}
.anb-lightbox button,.anb-lightbox a.anb-lb-btn{min-height:48px;display:inline-flex;align-items:center;padding:.6rem 1rem;border-radius:999px;border:2px solid #fff;background:#fff;color:#0b2a4a;font:inherit;font-weight:800;text-decoration:none;cursor:pointer}
.anb-lightbox img{max-width:min(100%,820px);max-height:calc(100dvh - 96px);width:auto;height:auto;object-fit:contain;background:#fff;border-radius:8px}
.anb-lb-open{cursor:zoom-in}
.color-entry .thumb img,.color-img{width:100%;max-width:100%;height:auto;display:block;box-sizing:border-box}
@media print{
  @page{size:letter portrait;margin:.4in}
  body.anb-printing-image{padding:0!important;margin:0!important}body.anb-printing-image>*{display:none!important}
  body.anb-printing-image .anb-lightbox{display:block!important;position:static;background:#fff;padding:0}
  body.anb-printing-image .anb-lightbox-bar{display:none!important}
  body.anb-printing-image .anb-lightbox img{width:7.7in;max-width:7.7in;height:auto;max-height:10.2in;object-fit:contain;margin:0 auto;display:block;border-radius:0}
}
`

const SELECTOR = '.color-entry .thumb, .color-frame, .dyk-img, .anb-lb-open'

let openState: { overlay: HTMLElement; pushed: boolean; opener: HTMLElement | null } | null = null

function closeLightbox(fromPopState = false) {
  if (!openState) return
  const { overlay, pushed, opener } = openState
  openState = null
  overlay.hidden = true
  document.body.style.overflow = ''
  document.body.classList.remove('anb-printing-image')
  opener?.focus?.()
  if (pushed && !fromPopState) window.history.back()
}

function ensureOverlay(doc: Document): HTMLElement {
  let overlay = doc.querySelector('.anb-lightbox') as HTMLElement | null
  if (overlay) return overlay
  overlay = doc.createElement('div')
  overlay.className = 'anb-lightbox'
  overlay.hidden = true
  overlay.setAttribute('role', 'dialog')
  overlay.setAttribute('aria-modal', 'true')
  overlay.setAttribute('aria-label', 'Image viewer')
  overlay.innerHTML =
    '<div class="anb-lightbox-bar">' +
    '<button type="button" class="anb-lb-close">← Back</button>' +
    '<span class="anb-lb-actions">' +
    '<a class="anb-lb-btn anb-lb-download" download>⬇ Download</a>' +
    '<button type="button" class="anb-lb-print">🖨 Print</button>' +
    '</span></div><img alt="">'
  doc.body.appendChild(overlay)
  overlay.querySelector('.anb-lb-close')?.addEventListener('click', () => closeLightbox())
  overlay.querySelector('.anb-lb-print')?.addEventListener('click', () => {
    doc.body.classList.add('anb-printing-image')
    window.print()
    setTimeout(() => doc.body.classList.remove('anb-printing-image'), 500)
  })
  overlay.addEventListener('click', (event) => {
    if (event.target === overlay) closeLightbox()
  })
  doc.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeLightbox()
    if (event.key === 'Tab' && openState) {
      const controls = Array.from(overlay.querySelectorAll<HTMLElement>('button, a[href]')).filter(
        (el) => !el.hasAttribute('disabled')
      )
      if (!controls.length) return
      const first = controls[0]
      const last = controls[controls.length - 1]
      if (event.shiftKey && doc.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && doc.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
  })
  window.addEventListener('popstate', () => closeLightbox(true))
  return overlay
}

export function openLightbox(
  src: string,
  alt: string,
  doc: Document = document,
  opener: HTMLElement | null = null
) {
  const overlay = ensureOverlay(doc)
  const img = overlay.querySelector('img') as HTMLImageElement
  img.src = src
  img.alt = alt
  const download = overlay.querySelector('.anb-lb-download') as HTMLAnchorElement
  download.href = src
  download.setAttribute('download', src.split('/').pop() || 'image')
  overlay.hidden = false
  doc.body.style.overflow = 'hidden'
  // A history entry makes the phone/browser back button close the viewer
  // instead of leaving the site.
  window.history.pushState({ anbLightbox: true }, '')
  openState = { overlay, pushed: true, opener }
  ;(overlay.querySelector('.anb-lb-close') as HTMLButtonElement)?.focus()
}

export function initImageLightbox(root: ParentNode = document) {
  const doc = (root as Document).body ? (root as Document) : document
  if (!doc.querySelector('style[data-anb-lightbox]')) {
    const style = doc.createElement('style')
    style.dataset.anbLightbox = 'true'
    style.textContent = lightboxCss
    doc.head.appendChild(style)
  }
  root.querySelectorAll(SELECTOR).forEach((node) => {
    const el = node as HTMLElement
    if (el.dataset.anbLbWired) return
    const img = (el.tagName === 'IMG' ? el : el.querySelector('img')) as HTMLImageElement | null
    const anchorHref = el.tagName === 'A' ? (el as HTMLAnchorElement).href : ''
    if (!img && !anchorHref) return
    el.dataset.anbLbWired = 'true'
    el.classList.add('anb-lb-open')
    if (el.tagName !== 'A') {
      el.setAttribute('role', 'button')
      el.setAttribute('tabindex', '0')
      el.setAttribute('aria-label', `View ${img?.alt || 'image'} full size`)
    }
    const open = (event: Event) => {
      event.preventDefault()
      openLightbox(img ? img.currentSrc || img.src : anchorHref, img?.alt || 'Image', doc, el)
    }
    el.addEventListener('click', open)
    el.addEventListener('keydown', (event) => {
      const key = (event as KeyboardEvent).key
      if (key === 'Enter' || key === ' ') open(event)
    })
  })
}
