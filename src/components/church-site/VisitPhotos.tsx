'use client'

import { useEffect } from 'react'

import { assetPath } from '@/lib/assetPath'

const sectionHtml = `
  <p class="kicker">A New Beginning Triad Church of Faith · Stokesdale, NC</p>
  <h2>Plan Your Visit</h2>
  <p class="lead">We would love to welcome you. Here is what to look for when you arrive — where to park, and the doors to come in.</p>
  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:16px;margin:20px 0">
    <div class="card"><h3>Sunday Service</h3><p>10:45–11:30 a.m.</p></div>
    <div class="card"><h3>Address</h3><p><a href="https://www.google.com/maps/dir/?api=1&amp;destination=9259+US-158%2C+Stokesdale%2C+NC+27357" target="_blank" rel="noopener noreferrer" aria-label="Get directions to 9259 US-158, Stokesdale, NC 27357 on Google Maps" style="font-weight:800;text-decoration:underline;text-underline-offset:3px;text-decoration-thickness:2px">9259 US-158, Stokesdale, NC 27357</a></p></div>
    <div class="card"><h3>Questions?</h3><p>Call or text <a href="tel:+13364023351" style="font-weight:800;text-decoration:underline;text-underline-offset:3px;text-decoration-thickness:2px">336-402-3351</a></p></div>
  </div>
  <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:18px">
    <figure class="card" style="margin:0">
      <img src="${assetPath('/church-assets/entrance-preview.jpg')}" alt="The covered entrance of A New Beginning Triad Church of Faith, with white double doors and a brick walkway." loading="lazy" style="width:100%;height:auto;border-radius:12px;display:block" />
      <figcaption style="margin-top:16px"><h3>Come in here</h3><p>The covered entrance with the white double doors is where to come in. We will be glad to see you.</p></figcaption>
    </figure>
    <figure class="card" style="margin:0">
      <img src="${assetPath('/church-assets/parking-preview.jpg')}" alt="Parking on the grass and gravel beside the church building." loading="lazy" style="width:100%;height:auto;border-radius:12px;display:block" />
      <figcaption style="margin-top:16px"><h3>Parking by the building</h3><p>Parking is on the grass and gravel beside the building, close to the entrance. Photo taken at our Christmas party, December 2026 — a Sunday morning is usually quieter than this.</p></figcaption>
    </figure>
  </div>
  <p style="margin-top:20px">Pastors James &amp; Lorraine Frazier invite you to join us. Come as you are — there is a place for you here. We walk by faith, not by sight (2 Corinthians 5:7).</p>
`

/**
 * Approved entrance/parking preview (Dec 25, 2026), integrated into the
 * existing Plan Your Visit page without replacing its generated content.
 */
export default function VisitPhotos() {
  useEffect(() => {
    if (document.getElementById('visit-entrance-parking')) return
    const heading = Array.from(document.querySelectorAll('h2')).find((el) =>
      el.textContent?.includes('Saving You a Seat')
    )
    const wrap = heading?.closest('.wrap') ?? heading?.parentElement
    const lead = wrap?.querySelector('.lead')
    if (!wrap || !lead) return
    const section = document.createElement('section')
    section.id = 'visit-entrance-parking'
    section.setAttribute('aria-label', 'Plan Your Visit')
    section.style.margin = '28px 0'
    section.innerHTML = sectionHtml
    lead.insertAdjacentElement('afterend', section)
    return () => section.remove()
  }, [])
  return null
}
