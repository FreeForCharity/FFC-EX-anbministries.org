'use client'

// Triad city + help-type filter (Justin approved Dec 30, 2026: city and
// surrounding area, county labels, Greensboro launch, honest NC 211 empty
// states for Winston-Salem / High Point / Stokesdale until Administrator
// verifies local listings there). No invented listings: every card below is
// a listing already published on Need Help, checked December 18, 2026.
// Statewide and Triad-wide cards appear under every city, after local cards.
import Link from 'next/link'
import { useState } from 'react'

type Area = 'greensboro' | 'winston-salem' | 'high-point' | 'stokesdale' | 'statewide' | 'triad'

type Resource = {
  category: string
  name: string
  detail: string
  phoneLabel: string
  phoneHref: string
  websiteLabel: string
  websiteHref: string
  area: Area
  place: string
  type: string
  alsoTypes?: string[]
  verifiedOn: string
}

const resources: Resource[] = [
  {
    category: 'Start here',
    name: 'NC 211',
    detail:
      'Free, confidential help finding local food, housing, utilities, and other support, 24 hours a day.',
    phoneLabel: 'Dial 2-1-1 or call 1-888-892-1162',
    phoneHref: 'tel:+18888921162',
    websiteLabel: 'nc211.org',
    websiteHref: 'https://nc211.org/',
    area: 'statewide',
    place: 'Statewide (all NC counties)',
    type: 'Utilities & bills',
    verifiedOn: 'December 18, 2026',
  },
  {
    category: 'Benefits',
    name: 'Guilford County Department of Social Services (DSS)',
    detail:
      'Apply for county benefits and services, including food assistance, Medicaid, and child care subsidy.',
    phoneLabel: '336-641-3000',
    phoneHref: 'tel:+13366413000',
    websiteLabel: 'guilfordcountync.gov',
    websiteHref: 'https://www.guilfordcountync.gov/divisionoffice/social-services',
    area: 'greensboro',
    place: 'Greensboro & surrounding area \u00b7 Guilford County',
    type: 'Health & benefits',
    verifiedOn: 'December 18, 2026',
  },
  {
    category: 'SNAP food assistance',
    name: 'NC Food and Nutrition Services (SNAP)',
    detail:
      'Monthly food benefits (food stamps) for eligible households. Apply through your county Department of Social Services; call this line for EBT card help.',
    phoneLabel: 'EBT help: 1-866-719-0141',
    phoneHref: 'tel:+18667190141',
    websiteLabel: 'ncdhhs.gov',
    websiteHref:
      'https://www.ncdhhs.gov/divisions/child-and-family-well-being/food-and-nutrition-services-food-stamps',
    area: 'statewide',
    place: 'Statewide (all NC counties)',
    type: 'Food',
    verifiedOn: 'December 18, 2026',
  },
  {
    category: 'WIC',
    name: 'Guilford County WIC',
    detail:
      'Nutrition support and healthy foods for pregnant and postpartum women, infants, and children under age 5.',
    phoneLabel: 'Greensboro: 336-641-3214',
    phoneHref: 'tel:+13366413214',
    websiteLabel: 'guilfordcountync.gov',
    websiteHref:
      'https://www.guilfordcountync.gov/government/departments-and-agencies/department-health-and-human-services/public-health/health-services-children/women-infants-and-children-wic',
    area: 'greensboro',
    place: 'Greensboro & surrounding area \u00b7 Guilford County',
    type: 'Food',
    verifiedOn: 'December 18, 2026',
  },
  {
    category: 'Medicaid',
    name: 'NC Medicaid',
    detail:
      'Health coverage for eligible North Carolina residents. Apply through your county Department of Social Services, or learn more and get member help here.',
    phoneLabel: '1-888-245-0179',
    phoneHref: 'tel:+18882450179',
    websiteLabel: 'medicaid.ncdhhs.gov',
    websiteHref: 'https://medicaid.ncdhhs.gov/',
    area: 'statewide',
    place: 'Statewide (all NC counties)',
    type: 'Health & benefits',
    verifiedOn: 'December 18, 2026',
  },
  {
    category: 'Housing',
    name: 'Coordinated Entry',
    detail: 'Entry point for housing and shelter referrals in Guilford County.',
    phoneLabel: '336-641-6672',
    phoneHref: 'tel:+13366416672',
    websiteLabel: 'guilfordcountync.gov',
    websiteHref:
      'https://www.guilfordcountync.gov/government/countywide-programs-and-initiatives/continuum-care/get-help',
    area: 'greensboro',
    place: 'Greensboro & surrounding area \u00b7 Guilford County',
    type: 'Housing & shelter',
    verifiedOn: 'December 18, 2026',
  },
  {
    category: 'Housing',
    name: 'Greensboro Housing Authority',
    detail:
      'Public housing and Housing Choice Voucher (Section 8) programs and waitlist information in Greensboro.',
    phoneLabel: '336-275-8501',
    phoneHref: 'tel:+13362758501',
    websiteLabel: 'gha-nc.org',
    websiteHref: 'https://www.gha-nc.org/',
    area: 'greensboro',
    place: 'Greensboro \u00b7 Guilford County',
    type: 'Housing & shelter',
    verifiedOn: 'December 18, 2026',
  },
  {
    category: 'Rent and eviction',
    name: 'UNCG Eviction Mediation and TEAM Rental Assistance',
    detail:
      'Eviction mediation and possible rental assistance for Guilford County residents. Contact them as early as possible if you receive an eviction notice.',
    phoneLabel: '336-334-3731',
    phoneHref: 'tel:+13363343731',
    websiteLabel: 'guilfordcountync.gov',
    websiteHref:
      'https://www.guilfordcountync.gov/government/countywide-programs-and-initiatives/continuum-care/get-help',
    area: 'greensboro',
    place: 'Greensboro & surrounding area \u00b7 Guilford County',
    type: 'Housing & shelter',
    verifiedOn: 'December 18, 2026',
  },
  {
    category: 'Utilities',
    name: 'Greensboro Urban Ministry Emergency Assistance',
    detail:
      'Food pantry and emergency utility help, including Duke Energy and Piedmont Natural Gas bills within five days of disconnection. Ask about current funds before you go.',
    phoneLabel: '336-271-5959, ext. 314',
    phoneHref: 'tel:+13362715959',
    websiteLabel: 'greensborourbanministry.org',
    websiteHref: 'https://www.greensborourbanministry.org/emergency-assistance-program',
    area: 'greensboro',
    place: 'Greensboro \u00b7 Guilford County',
    type: 'Utilities & bills',
    alsoTypes: ['Food'],
    verifiedOn: 'December 18, 2026',
  },
  {
    category: 'Jobs',
    name: 'NCWorks Career Center, Greensboro',
    detail:
      'Free job search help, career planning, training referrals, and employer connections at 2301 W. Meadowview Rd.',
    phoneLabel: '336-297-9444',
    phoneHref: 'tel:+13362979444',
    websiteLabel: 'ncworks.gov',
    websiteHref: 'https://www.ncworks.gov/',
    area: 'greensboro',
    place: 'Greensboro \u00b7 Guilford County',
    type: 'Jobs, childcare & transport',
    verifiedOn: 'December 18, 2026',
  },
  {
    category: 'Childcare',
    name: 'GenerationEd (Guilford County)',
    detail:
      'Early education and childcare help for Guilford County families, including Head Start and help understanding child care subsidy through DSS.',
    phoneLabel: '336-378-7700',
    phoneHref: 'tel:+13363787700',
    websiteLabel: 'gen-ednc.org',
    websiteHref: 'https://gen-ednc.org/parents/',
    area: 'greensboro',
    place: 'Greensboro & surrounding area \u00b7 Guilford County',
    type: 'Jobs, childcare & transport',
    verifiedOn: 'December 18, 2026',
  },
  {
    category: 'Transport',
    name: 'PART Regional Transportation',
    detail:
      'Regional bus service connecting Greensboro, High Point, Winston-Salem, and other Piedmont Triad communities, with schedules and fares online.',
    phoneLabel: '336-883-7278',
    phoneHref: 'tel:+13368837278',
    websiteLabel: 'partnc.org',
    websiteHref: 'https://www.partnc.org/',
    area: 'triad',
    place: 'Triad-wide \u00b7 Guilford, Forsyth & nearby counties',
    type: 'Jobs, childcare & transport',
    verifiedOn: 'December 18, 2026',
  },
  {
    category: 'Legal',
    name: 'Legal Aid of North Carolina',
    detail:
      'Free civil legal help for eligible residents with housing, benefits, domestic violence, consumer, and other civil matters.',
    phoneLabel: '1-866-219-5262',
    phoneHref: 'tel:+18662195262',
    websiteLabel: 'legalaidnc.org',
    websiteHref: 'https://legalaidnc.org/apply/',
    area: 'statewide',
    place: 'Statewide (all NC counties)',
    type: 'Crisis & safety',
    verifiedOn: 'December 18, 2026',
  },
  {
    category: 'Domestic violence',
    name: 'Family Service of the Piedmont',
    detail:
      '24-hour domestic violence and sexual assault crisis support, safety planning, advocacy, and shelter referrals in Guilford County.',
    phoneLabel: '24-hour crisis line: 336-273-7273',
    phoneHref: 'tel:+13362737273',
    websiteLabel: 'fspcares.org',
    websiteHref: 'https://fspcares.org/domestic-violence-and-sexual-assault/',
    area: 'greensboro',
    place: 'Greensboro & surrounding area \u00b7 Guilford County',
    type: 'Crisis & safety',
    verifiedOn: 'December 18, 2026',
  },
  {
    category: 'Mental health',
    name: 'SAMHSA National Helpline',
    detail:
      'Free, confidential treatment referral and information for mental health and substance use, 24 hours a day. In crisis, call or text 988.',
    phoneLabel: '1-800-662-4357',
    phoneHref: 'tel:+18006624357',
    websiteLabel: 'samhsa.gov',
    websiteHref: 'https://www.samhsa.gov/find-help/helplines/national-helpline',
    area: 'statewide',
    place: 'Statewide (all NC counties)',
    type: 'Crisis & safety',
    verifiedOn: 'December 18, 2026',
  },
  {
    category: 'Seniors',
    name: 'Senior Resources of Guilford',
    detail:
      'Meals, in-home and caregiver support, senior centers, and other services for older adults in Guilford County.',
    phoneLabel: '336-373-4816',
    phoneHref: 'tel:+13363734816',
    websiteLabel: 'senior-resources-guilford.org',
    websiteHref: 'https://www.senior-resources-guilford.org/contact-us',
    area: 'greensboro',
    place: 'Greensboro & surrounding area \u00b7 Guilford County',
    type: 'Seniors & veterans',
    verifiedOn: 'December 18, 2026',
  },
  {
    category: 'Veterans',
    name: 'Guilford County Veterans Services',
    detail:
      'Help for veterans and families with VA benefits, claims, and local referrals. In crisis, call 988 and press 1.',
    phoneLabel: '336-641-4684',
    phoneHref: 'tel:+13366414684',
    websiteLabel: 'guilfordcountync.gov',
    websiteHref:
      'https://www.guilfordcountync.gov/government/departments-and-agencies/veteran-services/contact-veterans-services',
    area: 'greensboro',
    place: 'Greensboro & surrounding area \u00b7 Guilford County',
    type: 'Seniors & veterans',
    verifiedOn: 'December 18, 2026',
  },
  {
    category: 'Shelter',
    name: 'Weaver House',
    detail: 'Emergency shelter support for adults in Greensboro.',
    phoneLabel: '336-553-2665',
    phoneHref: 'tel:+13365532665',
    websiteLabel: 'greensborourbanministry.org',
    websiteHref: 'https://www.greensborourbanministry.org/weaver-house',
    area: 'greensboro',
    place: 'Greensboro \u00b7 Guilford County',
    type: 'Housing & shelter',
    verifiedOn: 'December 18, 2026',
  },
  {
    category: 'Shelter',
    name: 'Pathways',
    detail: 'Temporary housing and support for families experiencing homelessness in Greensboro.',
    phoneLabel: '336-271-5959',
    phoneHref: 'tel:+13362715959',
    websiteLabel: 'greensborourbanministry.org',
    websiteHref: 'https://www.greensborourbanministry.org/pathways/',
    area: 'greensboro',
    place: 'Greensboro \u00b7 Guilford County',
    type: 'Housing & shelter',
    verifiedOn: 'December 18, 2026',
  },
]

const cities: Array<{ id: Area | 'all'; label: string; county: string }> = [
  { id: 'all', label: 'All Triad', county: 'Every verified listing' },
  { id: 'greensboro', label: 'Greensboro & surrounding area', county: 'Guilford County' },
  { id: 'winston-salem', label: 'Winston-Salem & surrounding area', county: 'Forsyth County' },
  {
    id: 'high-point',
    label: 'High Point & surrounding area',
    county: 'Guilford, Randolph, Davidson & Forsyth counties',
  },
  { id: 'stokesdale', label: 'Stokesdale & nearby', county: 'Guilford County' },
]

const types = [
  'All help',
  'Food',
  'Housing & shelter',
  'Utilities & bills',
  'Health & benefits',
  'Jobs, childcare & transport',
  'Crisis & safety',
  'Seniors & veterans',
]

function localCount(id: Area | 'all') {
  if (id === 'all') return resources.length
  return resources.filter((r) => r.area === id).length
}

function CrisisBar() {
  return (
    <section
      aria-label="Need help right now"
      style={{
        border: '2px solid #b91c1c',
        borderRadius: 16,
        padding: '8px 20px',
        margin: '24px 0',
        background: '#fef2f2',
        color: '#334155',
      }}
    >
      <p style={{ margin: '8px 0' }}>
        <strong>Need help right now?</strong> Emergency:{' '}
        <a
          href="tel:911"
          style={{ fontWeight: 700, display: 'inline-flex', alignItems: 'center', minHeight: 44 }}
        >
          Call 911
        </a>{' '}
        · Emotional crisis:{' '}
        <a
          href="tel:988"
          style={{ fontWeight: 700, display: 'inline-flex', alignItems: 'center', minHeight: 44 }}
        >
          Call or text 988
        </a>{' '}
        · Local help, including utilities:{' '}
        <a
          href="tel:211"
          style={{ fontWeight: 700, display: 'inline-flex', alignItems: 'center', minHeight: 44 }}
        >
          NC 211 (dial 2-1-1)
        </a>{' '}
        or{' '}
        <a
          href="tel:+18888921162"
          style={{ fontWeight: 700, display: 'inline-flex', alignItems: 'center', minHeight: 44 }}
        >
          1-888-892-1162
        </a>
      </p>
    </section>
  )
}

export default function CommunityResourcesFilter() {
  const [city, setCity] = useState<Area | 'all'>('all')
  const [type, setType] = useState('All help')

  const matchesType = (r: Resource) =>
    type === 'All help' || r.type === type || (r.alsoTypes?.includes(type) ?? false)
  const local =
    city === 'all'
      ? resources.filter((r) => r.area !== 'statewide' && r.area !== 'triad' && matchesType(r))
      : resources.filter((r) => r.area === city && matchesType(r))
  const everywhere = resources.filter(
    (r) => (r.area === 'statewide' || r.area === 'triad') && matchesType(r)
  )
  const shown = [...local, ...everywhere]
  const cityLabel = cities.find((c) => c.id === city)?.label ?? 'All Triad'
  const showEmptyState = city !== 'all' && local.length === 0

  const buttonStyle = (active: boolean): React.CSSProperties => ({
    minHeight: 48,
    padding: '10px 16px',
    borderRadius: 999,
    border: active ? '2px solid #EFE3AF' : '2px solid #3d5a73',
    background: active ? '#EFE3AF' : 'transparent',
    color: active ? '#071625' : '#EFF6FD',
    fontWeight: 700,
    fontSize: 16,
    cursor: 'pointer',
    textAlign: 'left',
  })

  return (
    <div style={{ background: '#071625' }}>
      <main
        id="main-content"
        style={{
          maxWidth: 880,
          margin: '0 auto',
          padding: '48px 20px 72px',
          lineHeight: 1.6,
          color: '#EFF6FD',
        }}
      >
        <p
          style={{
            letterSpacing: 2,
            textTransform: 'uppercase',
            fontSize: 13,
            fontWeight: 700,
            color: '#EFE3AF',
          }}
        >
          A New Beginning Triad Church of Faith
        </p>
        <h1 style={{ fontSize: 42, lineHeight: 1.15, margin: '8px 0 16px', color: '#FFFFFF' }}>
          Community Resources
        </h1>
        <p style={{ fontSize: 19 }}>
          You don&rsquo;t have to carry it alone. Pick your city and the kind of help you need
          &mdash; these are local organizations you can call directly. Availability changes, so
          please call to confirm before you travel.
        </p>
        <CrisisBar />
        <p>
          A New Beginning does not offer utility or bill-payment help &mdash; we cannot pay
          electric, gas, water, rent or other bills. For bill help, call NC 211 or the organizations
          below. We cannot guarantee aid from any listing; if you tell us what you need, we reply
          within 2 business days and will help you find who can help.
        </p>

        <h2 style={{ color: '#FFFFFF', marginTop: 36 }}>Step 1 &mdash; Pick your city</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }} role="group" aria-label="City">
          {cities.map((c) => (
            <button
              key={c.id}
              type="button"
              aria-pressed={city === c.id}
              onClick={() => setCity(c.id)}
              style={buttonStyle(city === c.id)}
            >
              {c.label} ({localCount(c.id)})
              <span style={{ display: 'block', fontWeight: 400, fontSize: 13 }}>{c.county}</span>
            </button>
          ))}
        </div>

        <h2 style={{ color: '#FFFFFF', marginTop: 32 }}>Step 2 &mdash; What kind of help?</h2>
        <div
          style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}
          role="group"
          aria-label="Kind of help"
        >
          {types.map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={type === t}
              onClick={() => setType(t)}
              style={{ ...buttonStyle(type === t), minHeight: 44 }}
            >
              {t}
            </button>
          ))}
        </div>

        <p aria-live="polite" style={{ marginTop: 24, color: '#DCE8F2' }}>
          Showing {shown.length} {shown.length === 1 ? 'listing' : 'listings'} &mdash; {cityLabel}
          {type !== 'All help' ? ` · ${type}` : ''}. Statewide help is included under every city.{' '}
          {(city !== 'all' || type !== 'All help') && (
            <button
              type="button"
              onClick={() => {
                setCity('all')
                setType('All help')
              }}
              style={{
                background: 'none',
                border: 'none',
                color: '#EFE3AF',
                fontWeight: 700,
                fontSize: 16,
                cursor: 'pointer',
                textDecoration: 'underline',
                minHeight: 44,
              }}
            >
              Clear filters
            </button>
          )}
        </p>

        {showEmptyState && (
          <section
            aria-label="No verified local listings yet"
            style={{
              background: '#FFFFFF',
              color: '#334155',
              borderRadius: 16,
              padding: 20,
              marginBottom: 16,
            }}
          >
            <h3 style={{ marginTop: 0, color: '#002f52' }}>No verified listings here yet.</h3>
            <p>
              We have not verified a{type !== 'All help' ? ` ${type}` : ''} listing in{' '}
              {cityLabel.replace(' & surrounding area', '').replace(' & nearby', '')} yet, and we
              won&rsquo;t post one until we have checked it. Please call{' '}
              <a href="tel:211" style={{ fontWeight: 700 }}>
                NC 211 (dial 2-1-1)
              </a>{' '}
              for free, confidential local help today &mdash; or tell us what you need and we reply
              within 2 business days.
              {everywhere.length > 0
                ? ' Statewide help that serves your city is listed below.'
                : ''}
            </p>
            <p style={{ display: 'flex', flexWrap: 'wrap', gap: '4px 20px', margin: 0 }}>
              <a
                href="tel:211"
                style={{
                  fontWeight: 700,
                  display: 'inline-flex',
                  alignItems: 'center',
                  minHeight: 44,
                }}
              >
                Call NC 211
              </a>
              <Link
                href="/need-help/"
                style={{
                  fontWeight: 700,
                  display: 'inline-flex',
                  alignItems: 'center',
                  minHeight: 44,
                }}
              >
                Tell us what you need
              </Link>
            </p>
          </section>
        )}

        <ul style={{ listStyle: 'none', padding: 0, display: 'grid', gap: 16 }}>
          {shown.map((r) => (
            <li
              key={r.name}
              style={{
                background: '#FFFFFF',
                color: '#334155',
                border: '1px solid #dbe7f3',
                borderRadius: 16,
                padding: 20,
              }}
            >
              <p
                style={{
                  margin: '0 0 4px',
                  color: '#004a82',
                  fontSize: 13,
                  fontWeight: 700,
                  letterSpacing: 1,
                  textTransform: 'uppercase',
                }}
              >
                {[r.type, ...(r.alsoTypes ?? [])].join(' · ')}
              </p>
              <h3 style={{ margin: '0 0 6px', color: '#002f52' }}>{r.name}</h3>
              <p style={{ margin: '0 0 8px', fontWeight: 700 }}>{r.place}</p>
              <p style={{ margin: '0 0 8px' }}>{r.detail}</p>
              <p style={{ margin: 0, display: 'flex', flexWrap: 'wrap', gap: '4px 20px' }}>
                <a
                  href={r.phoneHref}
                  style={{
                    fontWeight: 700,
                    display: 'inline-flex',
                    alignItems: 'center',
                    minHeight: 44,
                  }}
                >
                  {r.phoneLabel}
                </a>
                <a
                  href={r.websiteHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    fontWeight: 700,
                    display: 'inline-flex',
                    alignItems: 'center',
                    minHeight: 44,
                  }}
                >
                  {r.websiteLabel}
                </a>
              </p>
              <p style={{ margin: '8px 0 0', fontSize: 14 }}>Verified on: {r.verifiedOn}</p>
            </li>
          ))}
        </ul>

        <CrisisBar />
        <p>
          Still not sure?{' '}
          <Link href="/need-help/" style={{ color: '#EFE3AF', fontWeight: 700 }}>
            Tell us what you need
          </Link>{' '}
          &mdash; we reply within 2 business days, and we cannot guarantee aid. Or visit us Sunday
          10:45 a.m. in Stokesdale &mdash; come as you are.
        </p>
        <p style={{ marginTop: 36 }}>
          <Link href="/" style={{ color: '#EFE3AF', fontWeight: 700 }}>
            Back to the home page
          </Link>
        </p>
      </main>
    </div>
  )
}
