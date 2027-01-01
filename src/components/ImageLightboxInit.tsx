'use client'

import { useEffect } from 'react'
import { initImageLightbox } from '@/lib/imageLightbox'

export default function ImageLightboxInit() {
  useEffect(() => {
    initImageLightbox(document)
  }, [])
  return null
}
