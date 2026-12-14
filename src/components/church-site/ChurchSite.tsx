'use client'

import { useEffect, useRef } from 'react'
import { churchBody, churchScript, churchStyle } from './content'

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || ''

function withBase(text: string) {
  return text
    .split('__BASE__')
    .join(basePath)
    .split('href="assets/')
    .join(`href="${basePath}/church-assets/`)
    .split("href='assets/")
    .join(`href='${basePath}/church-assets/`)
}

export default function ChurchSite() {
  const ran = useRef(false)

  useEffect(() => {
    if (ran.current) return
    ran.current = true
    // Prep site is a hash-routed single-page app; run its script once mounted.
    const el = document.createElement('script')
    el.textContent = withBase(churchScript)
    document.body.appendChild(el)
  }, [])

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: churchStyle }} />
      <div dangerouslySetInnerHTML={{ __html: withBase(churchBody) }} />
    </>
  )
}
