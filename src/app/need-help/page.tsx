import Link from 'next/link'
import { pageMetadata } from '@/lib/pageMetadata'

export const metadata = pageMetadata({
  title: 'Need Help',
  description:
    'Request help from A New Beginning Triad Church of Faith and find Greensboro and Guilford County resources for food, shelter, housing, and crisis support.',
  path: '/need-help',
})

const FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSdtj_8LWteoE2c6DQ6sHrao8SVBnv7gT7iG1ZmW-myzwwKYlQ/viewform'

const resources = [
  {
    name: 'NC 211',
    detail: 'Free, confidential help finding local food, housing, utilities, and other support.',
    phoneLabel: 'Dial 2-1-1 or call 1-888-892-1162',
    phoneHref: 'tel:+18888921162',
  },
  {
    name: 'Guilford County Department of Social Services (DSS)',
    detail: 'County services and benefits, including food and family support programs.',
    phoneLabel: '336-641-3000',
    phoneHref: 'tel:+13366413000',
  },
  {
    name: 'Greensboro Urban Ministry',
    detail:
      'Local help with food, shelter, and emergency assistance. Ask NC 211 for current referral details.',
    phoneLabel: 'Ask NC 211: 2-1-1',
    phoneHref: 'tel:211',
  },
  {
    name: 'Coordinated Entry',
    detail: 'Entry point for housing and shelter referrals in Guilford County.',
    phoneLabel: '336-641-6672',
    phoneHref: 'tel:+13366416672',
  },
  {
    name: 'Weaver House',
    detail: 'Emergency shelter support in Greensboro.',
    phoneLabel: '336-553-2665',
    phoneHref: 'tel:+13365532665',
  },
  {
    name: 'Pathways',
    detail: 'Support for families experiencing homelessness.',
    phoneLabel: '336-271-5988',
    phoneHref: 'tel:+13362715988',
  },
]

export default function NeedHelpPage() {
  return (
    <main
      id="main-content"
      style={{ maxWidth: 880, margin: '0 auto', padding: '48px 20px 72px', lineHeight: 1.6 }}
    >
      <p style={{ letterSpacing: 2, textTransform: 'uppercase', fontSize: 13, fontWeight: 700 }}>
        A New Beginning Triad Church of Faith
      </p>
      <h1 style={{ fontSize: 44, lineHeight: 1.1, margin: '8px 0 16px' }}>Need Help?</h1>
      <p style={{ fontSize: 19 }}>
        If you need food, shelter, housing support, or someone to talk with, please start here. You
        are not alone, and we will do our best to point you to help.
      </p>
      <section
        aria-label="Emergency help"
        style={{ border: '2px solid #b91c1c', borderRadius: 16, padding: 20, margin: '28px 0' }}
      >
        <h2 style={{ marginTop: 0 }}>In an emergency</h2>
        <p>
          Call{' '}
          <a href="tel:911">
            <strong>911</strong>
          </a>{' '}
          for an emergency. If you are in crisis or thinking about harming yourself, call or text{' '}
          <a href="tel:988">
            <strong>988</strong>
          </a>{' '}
          for the Suicide and Crisis Lifeline, available 24 hours a day.
        </p>
      </section>
      <section
        aria-label="Request help from the church"
        style={{ border: '1px solid #d6d3d1', borderRadius: 16, padding: 24, margin: '28px 0' }}
      >
        <h2 style={{ marginTop: 0 }}>Request help from the church</h2>
        <p>
          Tell us what you need using our request form, or contact the church directly at{' '}
          <a href="tel:+13364023351">336-402-3351</a> or{' '}
          <a href="mailto:anbmins@gmail.com">anbmins@gmail.com</a>.
        </p>
        <p>
          <a
            href={FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-block',
              background: '#7c2d12',
              color: '#fff',
              padding: '12px 22px',
              borderRadius: 999,
              fontWeight: 700,
              textDecoration: 'none',
            }}
          >
            Open the Request Help form
          </a>
        </p>
        <p>
          Canned food may be available at any time, but please contact us first so we can arrange a
          pickup time. Other help depends on availability and donations, and we cannot promise to
          pay bills. If we cannot meet a need directly, we will try to connect you with a local
          resource that can.
        </p>
      </section>
      <section aria-label="Community resources">
        <h2>Community resources</h2>
        <ul style={{ listStyle: 'none', padding: 0, display: 'grid', gap: 16 }}>
          {resources.map((resource) => (
            <li
              key={resource.name}
              style={{ border: '1px solid #d6d3d1', borderRadius: 16, padding: 20 }}
            >
              <h3 style={{ margin: '0 0 6px' }}>{resource.name}</h3>
              <p style={{ margin: '0 0 8px' }}>{resource.detail}</p>
              <a
                href={resource.phoneHref}
                style={{
                  fontWeight: 700,
                  display: 'inline-flex',
                  alignItems: 'center',
                  minHeight: 44,
                }}
              >
                {resource.phoneLabel}
              </a>
            </li>
          ))}
        </ul>
      </section>
      <p style={{ marginTop: 36 }}>
        <Link href="/">Back to the home page</Link>
      </p>
    </main>
  )
}
