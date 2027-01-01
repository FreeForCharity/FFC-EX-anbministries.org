'use client'

import { useEffect } from 'react'
import { replaceLocation } from '@/lib/replaceLocation'

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || ''

/**
 * Sends a plain path such as /give on to the matching page of the
 * hash-routed church site (/#/give).
 *
 * The church site lives on the home page and switches pages by hash, so a
 * visitor who types the short address the Give page advertises would
 * otherwise land on the 404 page. A static export can't answer with an HTTP
 * redirect, so this does it in the browser, with a plain link as a fallback.
 */
export default function HashRedirect({ hashRoute, label }: { hashRoute: string; label: string }) {
  const target = `${basePath}/#/${hashRoute}`

  useEffect(() => {
    replaceLocation(target)
  }, [target])

  return (
    <main id="main-content" className="pt-[130px] pb-[54px]">
      <div className="py-[27px] w-[90%] md:w-[80%] mx-auto text-center">
        <p className="text-[16px] text-[#333]">
          Taking you to the <a href={target}>{label}</a> page…
        </p>
      </div>
    </main>
  )
}
