'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { assetPath } from '@/lib/assetPath'

const NAV_ITEMS = [
  { label: 'Need Help', href: '/need-help' },
  { label: 'Home', href: '/' },
  { label: 'Visit', href: '/#visit' },
  { label: 'Beliefs', href: '/#beliefs' },
  { label: 'Events', href: '/#events' },
  { label: 'Devotionals', href: '/devotionals' },
  { label: 'Kids & Families', href: '/kids-families' },
  { label: 'Transcripts', href: '/transcripts' },
  { label: 'Our Story', href: '/our-story' },
  { label: 'Give', href: '/giving' },
]

/**
 * Shared site header matching the standard header used on the other
 * pages (logo, primary navigation, mobile menu button, and Give).
 */
export default function SiteHeader({ currentPath }: { currentPath?: string }) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-[#DCE8F2] bg-white/95 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center gap-3.5 px-5 py-2.5">
        <Link
          href="/"
          aria-label="A New Beginning home"
          className="flex shrink-0 items-center gap-[11px] text-[#102A43] no-underline"
        >
          <Image
            src={assetPath('/Images/logo.webp')}
            alt="A New Beginning square logo — North Carolina outline with the Triad highlighted"
            width={46}
            height={46}
            className="h-[46px] w-[46px] rounded-[10px] object-cover shadow-[0_6px_16px_rgba(0,163,232,0.35)]"
          />
          <span>
            <span className="block font-serif text-[15px] leading-[1.1] font-bold">
              A New Beginning
            </span>
            <span
              className="block font-serif text-[11px] font-bold tracking-[0.08em] text-[#526A82] uppercase"
            >
              Triad Church of Faith
            </span>
          </span>
        </Link>
        <nav
          aria-label="Main"
          className="ml-auto hidden flex-wrap items-center justify-end gap-1 lg:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isCurrent = item.href === currentPath
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isCurrent ? 'page' : undefined}
                className={`inline-flex min-h-[44px] items-center rounded-full px-2.5 text-[13.5px] font-bold whitespace-nowrap no-underline hover:bg-[#E6F4FD] hover:text-[#004A82] ${
                  isCurrent ? 'bg-[#E6F4FD] text-[#004A82]' : 'text-[#102A43]'
                }`}
              >
                {item.label}
              </Link>
            )
          })}
        </nav>
        <button
          type="button"
          aria-expanded={menuOpen}
          aria-controls="site-mobile-menu"
          onClick={() => setMenuOpen((open) => !open)}
          className="ml-auto inline-flex min-h-[50px] shrink-0 items-center rounded-full border border-[#DCE8F2] bg-white px-4 font-serif text-[15px] font-bold text-[#102A43] lg:hidden"
        >
          {'\u2630 Menu'}
        </button>
        <Link
          href="/giving"
          className="inline-flex min-h-[50px] shrink-0 items-center rounded-full bg-gradient-to-br from-[#0077B6] to-[#002F52] px-5 font-serif text-[15px] font-extrabold text-white no-underline shadow-[0_8px_20px_rgba(0,119,182,0.28)] lg:hidden"
        >
          Give
        </Link>
      </div>
      {menuOpen && (
        <nav
          id="site-mobile-menu"
          aria-label="Mobile"
          className="border-t border-[#DCE8F2] bg-white px-5 py-3 lg:hidden"
        >
          <ul className="mx-auto w-full max-w-6xl space-y-1">
            {NAV_ITEMS.map((item) => {
              const isCurrent = item.href === currentPath
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isCurrent ? 'page' : undefined}
                    onClick={() => setMenuOpen(false)}
                    className={`block rounded-lg px-3 py-2.5 font-bold no-underline hover:bg-[#E6F4FD] hover:text-[#004A82] ${
                      isCurrent ? 'bg-[#E6F4FD] text-[#004A82]' : 'text-[#102A43]'
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>
      )}
    </header>
  )
}
