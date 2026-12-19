#!/usr/bin/env node
/**
 * Renders public/og-card.png -- the 1200x630 social card.
 *
 * The card shows the exact website banner logo
 * (public/church-assets/anb-logo-large.jpg, the wide blue banner on the
 * homepage) uncropped and undistorted, rather than a recreated
 * logo-and-text layout.
 *
 * Run after changing the banner, tagline or url:
 *
 *   pnpm run og:card
 *
 * WHY A COMMITTED PNG AND NOT `src/app/opengraph-image.tsx`
 * --------------------------------------------------------
 * Next's file convention is the obvious answer and it is wrong for this
 * deployment. Measured on a real `NEXT_PUBLIC_BASE_PATH` build of a fork
 * before this script existed:
 *
 *   <meta property="og:image"
 *         content="https://freeforcharity.github.io/opengraph-image?9c0da00d"/>
 *
 * The base path is missing. Next composes that URL from `metadataBase`
 * without consulting `basePath`, so on a project-path GitHub Pages deploy the
 * card 404s -- the same "composed by a path that does not know about the
 * prefix" failure that took every navigation link down in
 * FFC-EX-neurospike.org#17, arriving from the other direction. The convention
 * also writes the file with NO extension (`out/opengraph-image`), which
 * GitHub Pages does not serve as image/png.
 *
 * A file in public/ referenced through assetPath() has neither problem: that
 * helper is this template's single answer to the base path and is already
 * what every other asset uses.
 *
 * The font is ImageResponse's bundled sans face -- deliberately no font file
 * and no network fetch, so this runs in CI and offline.
 */
import { readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import React from 'react'
import { ImageResponse } from 'next/og.js'
import { isPng } from './png-signature.mjs'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const OUTPUT = path.join(ROOT, 'public', 'og-card.png')

export const CARD_WIDTH = 1200
export const CARD_HEIGHT = 630
export const LOGO_BLUE = '#00a2eb'
export const CREAM = '#f3e5c3'

/**
 * Relative luminance per WCAG 2.1, for a `#rrggbb` string.
 *
 * Returns null for anything it cannot parse, so a malformed themeColor falls
 * back to the dark palette rather than throwing mid-build or, worse, quietly
 * computing a luminance from garbage.
 */
export function relativeLuminance(hex) {
  const match = /^#?([0-9a-f]{6})$/i.exec(String(hex).trim())
  if (!match) return null

  const channels = [0, 2, 4].map((offset) => {
    const value = parseInt(match[1].slice(offset, offset + 2), 16) / 255
    return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4
  })

  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2]
}

/**
 * Text colours for a given background.
 *
 * The background is `siteConfig.themeColor`, and the palette CANNOT be fixed
 * light-on-dark: themeColor is the browser-UI colour, and this template ships
 * `#ffffff`. White text on a white card is not a subtle degradation -- it is
 * an empty image, and nothing downstream would report it, because a 1200x630
 * PNG of the right size is exactly what every other check looks for. The one exception is the approved preview (#46): cream text and middle rule on the exact logo blue.
 */
export function cardPalette(backgroundHex) {
  if (String(backgroundHex).trim().toLowerCase() === LOGO_BLUE)
    return { title: CREAM, accent: CREAM, body: CREAM, footnote: CREAM }
  const luminance = relativeLuminance(backgroundHex)
  const isLight = luminance !== null && luminance > 0.19 // dark text wins above this

  return isLight
    ? { title: '#0b1020', accent: '#0a2f6e', body: '#1f2937', footnote: '#0b1020' }
    : { title: '#ffffff', accent: '#f3e5c3', body: '#e6edfb', footnote: '#f3e5c3' }
}

const el = React.createElement

/**
 * The card's bottom line. The EIN part is left out while the EIN is empty (it
 * is awaiting the charity, see siteConfig.pending), rather than baking a
 * dangling "EIN " into the committed PNG.
 */
export function cardFootnote(siteConfig) {
  const ein = String(siteConfig.ein ?? '').trim()
  return `Supported by ${siteConfig.supportedBy.name}${ein ? ` · EIN ${ein}` : ''}`
}

export function cardElement(siteConfig, description, bannerSrc) {
  const background = LOGO_BLUE // exact logo blue (the banner's dominant blue), not darker
  const palette = cardPalette(background)
  // The description is intentionally not rendered: the exact website banner
  // already carries the full church name, large and readable at preview size.
  void description

  return el(
    'div',
    {
      style: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 40,
        width: '100%',
        height: '100%',
        padding: '48px',
        backgroundColor: background,
        color: palette.title,
      },
    },
    // The exact website banner logo (2048x446), scaled to the card width
    // with its aspect ratio preserved: uncropped and undistorted.
    bannerSrc
      ? el('img', {
          src: bannerSrc,
          width: 1104,
          height: 240,
          style: { display: 'flex', width: 1104, height: 240, objectFit: 'contain' },
        })
      : null,
    el(
      'div',
      { style: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 } },
      el('div', {
        style: {
          display: 'flex',
          width: 240,
          height: 4,
          borderRadius: 2,
          backgroundColor: palette.accent,
        },
      }),
      el(
        'div',
        {
          style: {
            display: 'flex',
            fontSize: 40,
            fontWeight: 600,
            lineHeight: 1.1,
            textAlign: 'center',
            color: palette.accent,
          },
        },
        siteConfig.tagline
      ),
      el(
        'div',
        { style: { display: 'flex', fontSize: 28, color: palette.footnote } },
        siteConfig.url.replace('https://', '')
      )
    )
  )
}

/**
 * True when `moduleUrl` (an `import.meta.url`) is the script node was started
 * with (`scriptPath`, i.e. `process.argv[1]`).
 *
 * Compared as file URLs built by pathToFileURL(), never by gluing `file://`
 * onto the path: on Windows argv[1] is `C:\...\generate-og-card.mjs` while
 * import.meta.url is `file:///C:/.../generate-og-card.mjs`, so the glued form
 * never matched and `pnpm run og:card` exited 0 having written nothing.
 * Windows paths are case-insensitive, so the comparison is too there.
 */
export function isMainModule(moduleUrl, scriptPath, platform = process.platform) {
  if (!scriptPath) return false
  const scriptUrl = pathToFileURL(path.resolve(scriptPath)).href
  return platform === 'win32'
    ? scriptUrl.toLowerCase() === String(moduleUrl).toLowerCase()
    : scriptUrl === moduleUrl
}

// Guarded so the exports above can be imported by a test without rendering.
if (isMainModule(import.meta.url, process.argv[1])) {
  // Imported from the TypeScript source rather than duplicated: the card must
  // say what the site says, and a second copy of the brand strings is exactly
  // how the two drift apart.
  // A file URL, not a bare path: on Windows import() reads `C:\...` as a URL
  // with the scheme `c:` and rejects it.
  const { siteConfig, cardDescription } = await import(
    pathToFileURL(path.join(ROOT, 'src', 'lib', 'site.config.ts')).href
  )

  const banner = await readFile(path.join(ROOT, 'public', 'church-assets', 'anb-logo-large.jpg'))
  const bannerSrc = `data:image/jpeg;base64,${banner.toString('base64')}`
  const response = new ImageResponse(cardElement(siteConfig, cardDescription(), bannerSrc), {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
  })
  const bytes = Buffer.from(await response.arrayBuffer())

  // The full 8-byte signature, not the `PNG` inside it: three ASCII letters
  // occur by accident in plenty of binary data, and this guard exists to stop
  // a non-PNG being written into public/, where it would next be noticed in a
  // browser rather than here. See scripts/png-signature.mjs.
  if (!isPng(bytes)) {
    throw new Error('ImageResponse did not return a PNG')
  }

  await writeFile(OUTPUT, bytes)
  console.log(
    `Wrote ${path.relative(ROOT, OUTPUT)} (${CARD_WIDTH}x${CARD_HEIGHT}, ${bytes.length} bytes)`
  )
}
