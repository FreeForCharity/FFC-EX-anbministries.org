'use client'

// Triad city + help-type filter (Justin approved Dec 30, 2026: city and
// surrounding area, county labels; Triad listings approved Dec 31, 2026:
// Winston-Salem 8, High Point 7, Stokesdale county-wide Guilford 3,
// Administrator-verified December 31, 2026; Greensboro 13 checked
// December 18, 2026). No invented listings and no guarantee of aid.
// Statewide and Triad-wide cards appear under every city, after local cards.
import Link from 'next/link'
import { useEffect, useState } from 'react'

type Area = 'greensboro' | 'winston-salem' | 'high-point' | 'stokesdale' | 'statewide' | 'triad'

type Resource = {
  category: string
  displayType?: string
  name: string
  detail: string
  phoneLabel: string
  phoneHref: string
  websiteLabel?: string
  websiteHref?: string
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
    phoneLabel: '336-641-3214',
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
  {
    category: 'BENEFITS / ECONOMIC HELP',
    displayType: 'BENEFITS / ECONOMIC HELP',
    name: 'Forsyth DSS',
    detail: 'Medicaid and economic help. Call to confirm what you qualify for before you travel.',
    phoneLabel: '336-703-3800',
    phoneHref: 'tel:+13367033800',
    area: 'winston-salem',
    place: 'Winston-Salem · Forsyth County',
    type: 'Health & benefits',
    verifiedOn: 'December 31, 2026',
  },
  {
    category: 'WIC / FAMILIES',
    displayType: 'WIC / FAMILIES',
    name: 'WIC',
    detail:
      'WIC help for families. Please call to confirm current details. Note: state directory entry dated February 14, 2025 — call to confirm.',
    phoneLabel: '336-703-3336',
    phoneHref: 'tel:+13367033336',
    area: 'winston-salem',
    place: 'Winston-Salem · Forsyth County',
    type: 'Food',
    alsoTypes: ['Health & benefits'],
    verifiedOn: 'December 31, 2026',
  },
  {
    category: 'HOUSING / COORDINATED INTAKE',
    displayType: 'HOUSING / COORDINATED INTAKE',
    name: 'Coordinated Intake',
    detail:
      'Start here for coordinated housing intake in Winston-Salem. Please call to confirm. Publish note: city webpage number shown; call to confirm.',
    phoneLabel: '336-721-9327',
    phoneHref: 'tel:+13367219327',
    area: 'winston-salem',
    place: 'Winston-Salem · Forsyth County',
    type: 'Housing & shelter',
    verifiedOn: 'December 31, 2026',
  },
  {
    category: 'RENT / UTILITIES / FOOD / MEDICINE',
    displayType: 'RENT / UTILITIES / FOOD / MEDICINE',
    name: 'Crisis Control',
    detail:
      'Rent, utilities, food, and prescription help may be available. Call to confirm eligibility — aid is not guaranteed.',
    phoneLabel: '(336)724-7453',
    phoneHref: 'tel:+13367247453',
    area: 'winston-salem',
    place: 'Winston-Salem · Forsyth + Stokes counties',
    type: 'Utilities & bills',
    alsoTypes: ['Food', 'Housing & shelter', 'Health & benefits'],
    verifiedOn: 'December 31, 2026',
  },
  {
    category: 'FAMILY SHELTER',
    displayType: 'FAMILY SHELTER',
    name: 'Salvation Center Hope',
    detail: 'Family shelter. This listing is not rent or utility funding.',
    phoneLabel: '336-777-8611',
    phoneHref: 'tel:+13367778611',
    area: 'winston-salem',
    place: 'Winston-Salem · Forsyth County',
    type: 'Housing & shelter',
    verifiedOn: 'December 31, 2026',
  },
  {
    category: 'JOBS',
    displayType: 'JOBS',
    name: 'NCWorks Forsyth',
    detail: 'Job search and career help in Forsyth County.',
    phoneLabel: '336-464-0520',
    phoneHref: 'tel:+13364640520',
    area: 'winston-salem',
    place: 'Winston-Salem · Forsyth County',
    type: 'Jobs, childcare & transport',
    verifiedOn: 'December 31, 2026',
  },
  {
    category: 'SUPPORT',
    displayType: 'SUPPORT',
    name: 'Bridges Hope',
    detail: 'Open Monday–Friday, 8:30 a.m.–4:30 p.m. If you are in danger, call 911.',
    phoneLabel: '(336)776-3255',
    phoneHref: 'tel:+13367763255',
    area: 'winston-salem',
    place: 'Winston-Salem · Forsyth County',
    type: 'Crisis & safety',
    verifiedOn: 'December 31, 2026',
  },
  {
    category: 'SENIORS',
    displayType: 'SENIORS',
    name: 'Senior Services',
    detail: 'Help and services for older adults in Forsyth County.',
    phoneLabel: '336-724-2040',
    phoneHref: 'tel:+13367242040',
    area: 'winston-salem',
    place: 'Winston-Salem · Forsyth County',
    type: 'Seniors & veterans',
    verifiedOn: 'December 31, 2026',
  },
  {
    category: 'FOOD / POSSIBLE RENT + UTILITIES',
    displayType: 'FOOD / POSSIBLE RENT + UTILITIES',
    name: 'Open Door',
    detail:
      'Monthly food box and meals. Rent or utility help may be possible — please call to confirm; aid is not guaranteed.',
    phoneLabel: '(336)885-0191',
    phoneHref: 'tel:+13368850191',
    area: 'high-point',
    place: 'High Point · Guilford County area — ask about your home county',
    type: 'Food',
    alsoTypes: ['Utilities & bills', 'Housing & shelter'],
    verifiedOn: 'December 31, 2026',
  },
  {
    category: 'HOUSING / COORDINATED ENTRY',
    displayType: 'HOUSING / COORDINATED ENTRY',
    name: 'Guilford Coordinated Entry',
    detail:
      'Start here for coordinated housing entry. Some Tuesdays at the High Point library — call to confirm.',
    phoneLabel: '336-641-6672',
    phoneHref: 'tel:+13366416672',
    area: 'high-point',
    place: 'High Point · Guilford County',
    type: 'Housing & shelter',
    verifiedOn: 'December 31, 2026',
  },
  {
    category: 'BENEFITS / ENERGY / FOOD',
    displayType: 'BENEFITS / ENERGY / FOOD',
    name: 'Guilford DSS — High Point',
    detail: 'LIEAP/CIP energy help, food help, and Medicaid. Call to confirm eligibility.',
    phoneLabel: '336-641-3000',
    phoneHref: 'tel:+13366413000',
    area: 'high-point',
    place: 'High Point · Guilford County · 325 E Russell',
    type: 'Health & benefits',
    alsoTypes: ['Food', 'Utilities & bills'],
    verifiedOn: 'December 31, 2026',
  },
  {
    category: 'JOBS',
    displayType: 'JOBS',
    name: 'NCWorks High Point',
    detail: 'Job search and career help in High Point.',
    phoneLabel: '(336)804-6451',
    phoneHref: 'tel:+13368046451',
    area: 'high-point',
    place: 'High Point · Guilford County area',
    type: 'Jobs, childcare & transport',
    verifiedOn: 'December 31, 2026',
  },
  {
    category: 'CRISIS / FAMILY SERVICE',
    displayType: 'CRISIS / FAMILY SERVICE',
    name: 'Family Service',
    detail:
      'Crisis line (336)273-7273. Slane location: (336)889-6161. If you are in danger, call 911.',
    phoneLabel: '(336)273-7273',
    phoneHref: 'tel:+13362737273',
    area: 'high-point',
    place: 'High Point · Guilford County area',
    type: 'Crisis & safety',
    verifiedOn: 'December 31, 2026',
  },
  {
    category: 'WIC / FAMILIES',
    displayType: 'WIC / FAMILIES',
    name: 'WIC — High Point',
    detail: 'WIC help for families in High Point. Please call to confirm current details.',
    phoneLabel: '336-641-7571',
    phoneHref: 'tel:+13366417571',
    area: 'high-point',
    place: 'High Point · Guilford County · 501 E Green',
    type: 'Food',
    alsoTypes: ['Health & benefits'],
    verifiedOn: 'December 31, 2026',
  },
  {
    category: 'SENIORS / MEALS',
    displayType: 'SENIORS / MEALS',
    name: 'Senior Resources — High Point',
    detail: 'Meals and senior help for adults 60+. Call to confirm.',
    phoneLabel: '336-884-6981',
    phoneHref: 'tel:+13368846981',
    area: 'high-point',
    place: 'High Point · Guilford County area',
    type: 'Seniors & veterans',
    alsoTypes: ['Food'],
    verifiedOn: 'December 31, 2026',
  },
  {
    category: 'COUNTY BENEFITS',
    displayType: 'COUNTY BENEFITS',
    name: 'Guilford DSS',
    detail:
      'No verified Stokesdale-only listing yet. Stokesdale residents use Guilford County services — call to confirm.',
    phoneLabel: '336-641-3000',
    phoneHref: 'tel:+13366413000',
    area: 'stokesdale',
    place: 'Stokesdale · Guilford County (Stokesdale)',
    type: 'Health & benefits',
    alsoTypes: ['Food'],
    verifiedOn: 'December 31, 2026',
  },
  {
    category: 'WIC / FAMILIES',
    displayType: 'WIC / FAMILIES',
    name: 'WIC — Greensboro',
    detail: 'WIC help for Stokesdale families through Guilford County. Please call to confirm.',
    phoneLabel: '336-641-3214',
    phoneHref: 'tel:+13366413214',
    area: 'stokesdale',
    place: 'Stokesdale · Guilford County (Stokesdale)',
    type: 'Food',
    alsoTypes: ['Health & benefits'],
    verifiedOn: 'December 31, 2026',
  },
  {
    category: 'HOUSING / COORDINATED ENTRY',
    displayType: 'HOUSING / COORDINATED ENTRY',
    name: 'Guilford Coordinated Entry',
    detail: 'Start here for coordinated housing entry in Guilford County. Please call to confirm.',
    phoneLabel: '336-641-6672',
    phoneHref: 'tel:+13366416672',
    area: 'stokesdale',
    place: 'Stokesdale · Guilford County (Stokesdale)',
    type: 'Housing & shelter',
    verifiedOn: 'December 31, 2026',
  },
]

// Justin approved Dec 31, 2026 chips design: city name only with county
// below, then short help chips. Internal listing types stay exact; chips
// map to them so no listing wording or category is invented.
const cities: Array<{ id: Area | 'all'; label: string; county: string }> = [
  { id: 'all', label: 'All Triad', county: 'Every city' },
  { id: 'greensboro', label: 'Greensboro', county: 'Guilford County' },
  { id: 'winston-salem', label: 'Winston-Salem', county: 'Forsyth County' },
  { id: 'high-point', label: 'High Point', county: 'Guilford & nearby' },
  { id: 'stokesdale', label: 'Stokesdale', county: 'Guilford County' },
]

const types = ['All help', 'Food', 'Shelter', 'Bills', 'Jobs', 'Seniors'] as const

const chipType: Record<(typeof types)[number], string | null> = {
  'All help': null,
  Food: 'Food',
  Shelter: 'Housing & shelter',
  Bills: 'Utilities & bills',
  Jobs: 'Jobs, childcare & transport',
  Seniors: 'Seniors & veterans',
}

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
      <p style={{ margin: '12px 0 4px' }}>
        <strong>Need help right now?</strong>
      </p>
      <p style={{ margin: '4px 0' }}>
        Emergency:{' '}
        <a
          href="tel:911"
          style={{
            fontWeight: 700,
            display: 'inline-flex',
            alignItems: 'center',
            minHeight: 44,
          }}
        >
          Call 911
        </a>
      </p>
      <p style={{ margin: '4px 0' }}>
        Emotional crisis:{' '}
        <a
          href="tel:988"
          style={{
            fontWeight: 700,
            display: 'inline-flex',
            alignItems: 'center',
            minHeight: 44,
          }}
        >
          Call or text 988
        </a>
      </p>
      <p style={{ margin: '4px 0 12px' }}>
        Local help, including utilities:{' '}
        <a
          href="tel:211"
          style={{
            fontWeight: 700,
            display: 'inline-flex',
            alignItems: 'center',
            minHeight: 44,
          }}
        >
          NC 211 (dial 2-1-1)
        </a>{' '}
        or{' '}
        <a
          href="tel:+18888921162"
          style={{
            fontWeight: 700,
            display: 'inline-flex',
            alignItems: 'center',
            minHeight: 44,
          }}
        >
          1-888-892-1162
        </a>
      </p>
    </section>
  )
}

export default function CommunityResourcesFilter() {
  const [city, setCity] = useState<Area | 'all'>('all')
  // Help & Hope city links land here pre-filtered (?city=greensboro etc.).
  useEffect(() => {
    const param = new URLSearchParams(window.location.search).get('city')
    if (param && cities.some((c) => c.id === param)) setCity(param as Area | 'all')
  }, [])
  const [type, setType] = useState<(typeof types)[number]>('All help')
  const [showAll, setShowAll] = useState(false)

  const internalType = chipType[type]
  const matchesType = (r: Resource) =>
    internalType === null ||
    r.type === internalType ||
    (r.alsoTypes?.includes(internalType) ?? false)
  const local =
    city === 'all'
      ? resources.filter((r) => r.area !== 'statewide' && r.area !== 'triad' && matchesType(r))
      : resources.filter((r) => r.area === city && matchesType(r))
  const everywhere = resources.filter(
    (r) => (r.area === 'statewide' || r.area === 'triad') && matchesType(r)
  )
  const shown = [...local, ...everywhere]
  const visible = showAll ? shown : shown.slice(0, 5)
  const cityLabel = cities.find((c) => c.id === city)?.label ?? 'All Triad'
  const showEmptyState = city !== 'all' && local.length === 0

  const cityButtonStyle = (active: boolean): React.CSSProperties => ({
    minHeight: 72,
    padding: '14px 12px',
    borderRadius: 16,
    border: active ? '2px solid #16233f' : '2px solid #bcd9ec',
    background: active ? '#16233f' : '#FFFFFF',
    color: active ? '#FFFFFF' : '#16233f',
    fontWeight: 800,
    fontSize: 19,
    cursor: 'pointer',
    textAlign: 'center',
  })

  const chipStyle = (active: boolean): React.CSSProperties => ({
    minHeight: 48,
    padding: '11px 18px',
    borderRadius: 999,
    border: '2px solid #0095D8',
    background: active ? '#0095D8' : '#FFFFFF',
    color: active ? '#FFFFFF' : '#16233f',
    fontWeight: 800,
    fontSize: 16,
    cursor: 'pointer',
  })

  return (
    <div style={{ background: 'var(--anb-page-bg)' }}>
      <main id="main-content" style={{ lineHeight: 1.6, color: '#16233f' }}>
        <section
          style={{
            background: 'var(--anb-hero-gradient)',
            borderBottom: '6px solid var(--anb-hero-gold-rule)',
            padding: '20px 0 26px',
          }}
        >
          <div style={{ maxWidth: 880, margin: '0 auto', padding: '0 20px' }}>
            <nav
              aria-label="Breadcrumb"
              style={{
                fontSize: 15,
                fontWeight: 700,
                color: '#DCEEFF',
                margin: 0,
                textShadow: '0 1px 10px rgba(0,47,82,.65)',
              }}
            >
              <Link
                href="/"
                style={{ color: '#FFFFFF', fontWeight: 800, textDecoration: 'underline' }}
              >
                Home
              </Link>{' '}
              &gt; <span aria-current="page">Community Resources</span>
            </nav>
            <p
              style={{
                display: 'inline-block',
                background: '#16233f',
                color: '#efe3af',
                padding: '6px 12px',
                borderRadius: 999,
                fontSize: 12,
                letterSpacing: 1,
                fontWeight: 700,
                margin: 0,
              }}
            >
              FOOD &amp; LOCAL RESOURCES
            </p>
            <h1
              style={{
                fontSize: 42,
                lineHeight: 1.05,
                margin: '10px 0 6px',
                color: '#FFFFFF',
              }}
            >
              Find Help Near You
            </h1>
            <p
              style={{
                fontSize: 18,
                fontWeight: 600,
                margin: 0,
                color: '#DCEEFF',
                textShadow: '0 1px 10px rgba(0,47,82,.65)',
              }}
            >
              You don&rsquo;t have to carry it alone. Pick your city, then pick what you need.
            </p>
          </div>
        </section>
        <div style={{ maxWidth: 880, margin: '0 auto', padding: '22px 20px 72px' }}>
          <CrisisBar />
          <p>
            A New Beginning does not offer utility or bill-payment help &mdash; we cannot pay
            electric, gas, water, rent or other bills. For bill help, call NC 211 or the organizations
            below. We cannot guarantee aid from any listing; if you tell us what you need, we reply
            within 2 business days and will help you find who can help.
          </p>

          <p
            style={{
              fontSize: 13,
              fontWeight: 800,
              letterSpacing: 1,
              color: '#0077b6',
              margin: '18px 0 4px',
            }}
          >
            STEP 1
          </p>
          <h2 style={{ margin: '0 0 12px' }}>Pick your city</h2>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
              gap: 10,
            }}
            role="group"
            aria-label="City"
          >
            {cities.map((c) => (
              <button
                key={c.id}
                type="button"
                aria-pressed={city === c.id}
                onClick={() => {
                  setCity(c.id)
                  setShowAll(false)
                }}
                style={cityButtonStyle(city === c.id)}
              >
                {c.label}
                <span
                  style={{
                    display: 'block',
                    marginTop: 5,
                    fontWeight: 700,
                    fontSize: 13,
                    color: city === c.id ? '#efe3af' : '#52657d',
                  }}
                >
                  {c.id === 'all' ? c.county : `${c.county} · ${localCount(c.id)}`}
                </span>
              </button>
            ))}
        </div>

          <p
            style={{
              fontSize: 13,
              fontWeight: 800,
              letterSpacing: 1,
              color: '#0077b6',
              margin: '18px 0 4px',
            }}
          >
            STEP 2
          </p>
          <h2 style={{ margin: '0 0 12px' }}>What do you need?</h2>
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
                onClick={() => {
                  setType(t)
                  setShowAll(false)
                }}
                style={chipStyle(type === t)}
              >
                {t}
              </button>
            ))}
        </div>

          <p aria-live="polite" style={{ marginTop: 24, color: '#334155' }}>
            Showing {shown.length} {shown.length === 1 ? 'listing' : 'listings'} &mdash; {cityLabel}
            {type !== 'All help' ? ` · ${type}` : ''}. A few NC programs, like 211, show under every
            city.{' '}
            {(city !== 'all' || type !== 'All help') && (
              <button
                type="button"
                onClick={() => {
                  setCity('all')
                  setType('All help')
                  setShowAll(false)
                }}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#006da8',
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

          {type === 'Bills' && (
            <p
              role="note"
              style={{
                background: '#FFFFFF',
                borderLeft: '6px solid #0095D8',
                borderRadius: 12,
                padding: '13px 16px',
                fontWeight: 600,
              }}
            >
              &ldquo;Bills&rdquo; shows local organizations that may help &mdash; the church does not
              pay bills, and aid is not guaranteed. Call to confirm before you travel.
            </p>
          )}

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
                We have not verified a{type !== 'All help' ? ` ${type}` : ''} listing in {cityLabel}{' '}
                yet, and we won&rsquo;t post one until we have checked it. Please call{' '}
                <a href="tel:211" style={{ fontWeight: 700 }}>
                  NC 211 (dial 2-1-1)
                </a>{' '}
                for free, confidential local help today &mdash; or tell us what you need and we reply
                within 2 business days.
                {everywhere.length > 0 ? ' A few NC programs, like 211, are listed below.' : ''}
              </p>
              <p
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '4px 20px',
                  margin: 0,
                }}
              >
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
            {visible.map((r) => (
              <li
                key={`${r.area}-${r.name}-${r.place}`}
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
                  {r.displayType ?? [r.type, ...(r.alsoTypes ?? [])].join(' · ')}
                </p>
                <h3 style={{ margin: '0 0 6px', color: '#002f52' }}>{r.name}</h3>
                <p style={{ margin: '0 0 8px', fontWeight: 700 }}>{r.place}</p>
                <p style={{ margin: '0 0 8px' }}>{r.detail}</p>
                <p
                  style={{
                    margin: 0,
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    gap: '10px 20px',
                  }}
                >
                  {/* Call button with the number still listed (Justin,
                      Dec 31, 2026); website stays an underlined link.
                      No per-listing email unless an organization needs it. */}
                  <a
                    href={r.phoneHref}
                    className="anb-call-btn"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      minHeight: 48,
                      padding: '12px 20px',
                      borderRadius: 999,
                      background: '#0077b6',
                      color: '#FFFFFF',
                      fontWeight: 800,
                      fontSize: 17,
                      lineHeight: 1.25,
                      textDecoration: 'none',
                    }}
                  >
                    {/^[\d(]/.test(r.phoneLabel) ? `Call ${r.phoneLabel}` : r.phoneLabel}
                  </a>
                  {r.websiteHref && r.websiteLabel && (
                    <a
                      href={r.websiteHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        fontWeight: 700,
                        color: '#006da8',
                        display: 'inline-flex',
                        alignItems: 'center',
                        minHeight: 44,
                        textDecoration: 'underline',
                        textDecorationThickness: 2,
                        textUnderlineOffset: 3,
                      }}
                    >
                      {r.websiteLabel}
                    </a>
                  )}
                </p>
                <p style={{ margin: '8px 0 0', fontSize: 14 }}>Verified on: {r.verifiedOn}</p>
              </li>
            ))}
          </ul>

          {shown.length > 5 && (
            <p style={{ textAlign: 'center', margin: '20px 0 4px' }}>
              <button
                type="button"
                aria-expanded={showAll}
                onClick={() => setShowAll((v) => !v)}
                style={{
                  minHeight: 52,
                  padding: '13px 26px',
                  borderRadius: 999,
                  border: '2px solid #0095D8',
                  background: showAll ? '#FFFFFF' : '#0095D8',
                  color: showAll ? '#16233f' : '#FFFFFF',
                  fontWeight: 800,
                  fontSize: 17,
                  cursor: 'pointer',
                }}
              >
                {showAll ? 'Show less' : `Show all ${shown.length}`}
              </button>
            </p>
          )}

          <CrisisBar />
          <p>
            Still not sure?{' '}
            <Link href="/need-help/" style={{ color: '#006da8', fontWeight: 700 }}>
              Tell us what you need
            </Link>{' '}
            &mdash; we reply within 2 business days, and we cannot guarantee aid. Or visit us Sunday
            10:45 a.m. in Stokesdale &mdash; come as you are.
          </p>
          <p style={{ marginTop: 36 }}>
            <Link href="/" style={{ color: '#006da8', fontWeight: 700 }}>
              Back to the home page
            </Link>
          </p>
        </div>
      </main>
    </div>
  )
}
