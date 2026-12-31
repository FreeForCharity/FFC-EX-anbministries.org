// Print view for this week's Kids Book: both pages, letter portrait,
// one page each (Justin approved live Dec 31, 2026).
import type { Metadata } from 'next'
import Link from 'next/link'
import PrintBookButton from '@/components/PrintBookButton'
import { assetPath } from '@/lib/assetPath'
import { pageMetadata } from '@/lib/pageMetadata'

export const metadata: Metadata = {
  ...pageMetadata({
    title: 'Print This Week’s Kids Book',
    description: 'Print both pages of this week’s Kids Book — Praise the Lord, Psalm 150:6.',
    path: '/kids-faith/print-book',
  }),
  robots: { index: false, follow: true },
}

const printCss = `
.anb-print-book{max-width:820px;margin:0 auto;padding:24px 16px 60px;color:#16233f}
.anb-print-book img{width:100%;height:auto;display:block;background:#fff;border:1px solid #e5dcc8;margin:18px 0}
@media print{
  @page{size:letter portrait;margin:.4in}
  .anb-print-book{padding:0;max-width:none}
  .anb-print-book .no-print{display:none!important}
  body>*:not(.anb-print-book){display:none!important}
  .anb-print-book img{width:7.7in;max-width:7.7in;height:auto;max-height:10.2in;object-fit:contain;margin:0 auto;border:0;page-break-after:always}
  .anb-print-book img:last-of-type{page-break-after:auto}
}
`

export default function KidsPrintBookPage() {
  return (
    <main id="main-content" className="anb-print-book">
      <style>{printCss}</style>
      <div className="no-print">
        <h1>Print This Week’s Kids Book</h1>
        <p>
          <strong>Praise the Lord! — Psalm 150:6.</strong> Page 1 is the story to read together.
          Page 2 is the coloring page. Tap Print Both Pages, or save as PDF from your print screen
          to download the book.
        </p>
        <p>
          <PrintBookButton /> <Link href="/kids-faith/">← Back to Kids &amp; Families</Link>
        </p>
      </div>
      <img
        src={assetPath('/church-assets/kids-book-psalm-150-6-page1.svg')}
        alt="Page 1: Praise the Lord story, verse, and prayer — Psalm 150:6"
        width={1275}
        height={1650}
      />
      <img
        src={assetPath('/church-assets/kids-book-psalm-150-6-page2.svg')}
        alt="Page 2: Praise the Lord coloring page, Psalm 150:6"
        width={1275}
        height={1650}
      />
    </main>
  )
}
