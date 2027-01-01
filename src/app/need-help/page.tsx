import Link from 'next/link'
import SiteHeader from '@/components/church-site/SiteHeader'
import { pageMetadata } from '@/lib/pageMetadata'

export const metadata = pageMetadata({
  title: 'Need Help',
  description:
    'Request help from A New Beginning Triad Church of Faith and find verified Greensboro and Guilford County resources for SNAP, WIC, Medicaid, housing, rent, utilities, jobs, childcare, transport, legal aid, domestic violence, mental health, seniors, and veterans.',
  path: '/need-help',
})

const FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSdtj_8LWteoE2c6DQ6sHrao8SVBnv7gT7iG1ZmW-myzwwKYlQ/viewform'

// Phone numbers and websites checked against official sources on
// December 18, 2026. Programs and funding change, so call to confirm
// eligibility and current availability.
const resources = [
  {
    category: 'Start here',
    name: 'NC 211',
    detail:
      'Free, confidential help finding local food, housing, utilities, and other support, 24 hours a day.',
    phoneLabel: 'Dial 2-1-1 or call 1-888-892-1162',
    phoneHref: 'tel:+18888921162',
    websiteLabel: 'nc211.org',
    websiteHref: 'https://nc211.org/',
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
  },
  {
    category: 'SNAP food assistance',
    name: 'NC Food and Nutrition Services (SNAP)',
    detail:
      'Monthly food benefits (food stamps) for eligible households. Apply through Guilford County DSS above; call this line for EBT card help.',
    phoneLabel: 'EBT help: 1-866-719-0141',
    phoneHref: 'tel:+18667190141',
    websiteLabel: 'ncdhhs.gov',
    websiteHref:
      'https://www.ncdhhs.gov/divisions/child-and-family-well-being/food-and-nutrition-services-food-stamps',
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
  },
  {
    category: 'Medicaid',
    name: 'NC Medicaid',
    detail:
      'Health coverage for eligible North Carolina residents. Apply through Guilford County DSS above or learn more and get member help here.',
    phoneLabel: '1-888-245-0179',
    phoneHref: 'tel:+18882450179',
    websiteLabel: 'medicaid.ncdhhs.gov',
    websiteHref: 'https://medicaid.ncdhhs.gov/',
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
  },
  {
    category: 'Shelter',
    name: 'Weaver House',
    detail: 'Emergency shelter support for adults in Greensboro.',
    phoneLabel: '336-553-2665',
    phoneHref: 'tel:+13365532665',
    websiteLabel: 'greensborourbanministry.org',
    websiteHref: 'https://www.greensborourbanministry.org/weaver-house',
  },
  {
    category: 'Shelter',
    name: 'Pathways',
    detail: 'Temporary housing and support for families experiencing homelessness in Greensboro.',
    phoneLabel: '336-271-5959',
    phoneHref: 'tel:+13362715959',
    websiteLabel: 'greensborourbanministry.org',
    websiteHref: 'https://www.greensborourbanministry.org/pathways/',
  },
]

export default function NeedHelpPage() {
  return (
    <>
      <SiteHeader />
      {/* Navy background: exact dark --bg value from church-site content.ts. */}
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
            Need Help
          </h1>
          <p style={{ fontSize: 19 }}>
            You are not alone. Reach out to the church, or contact a trusted local resource below.{' '}
            <strong>
              Please note: A New Beginning does not offer utility or bill-payment help. We cannot
              pay electric, gas, water, rent, or other bills.
            </strong>{' '}
            For help with utilities or bills, please contact NC 211 by dialing{' '}
            <a href="tel:211" className="font-bold text-[#004a82] underline">
              2-1-1
            </a>
            , or Greensboro Urban Ministry Emergency Assistance at{' '}
            <a href="tel:+13362715959" className="font-bold text-[#004a82] underline">
              336-271-5959, ext. 314
            </a>
            , listed in the community resources below.
          </p>
          <section
            aria-label="Food and local resources by city"
            style={{
              border: '2px solid #f2c94c',
              borderRadius: 16,
              padding: 20,
              margin: '28px 0',
              background: '#FFFFFF',
              color: '#334155',
            }}
          >
            <h2 style={{ marginTop: 0, color: '#002f52' }}>
              Looking for food or local help near you?
            </h2>
            <p>
              Pick your city — Greensboro, Winston-Salem, High Point or Stokesdale — and the kind of
              help you need. These are local organizations you can call directly.
            </p>
            <p>
              <Link
                href="/community-resources/"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  minHeight: 48,
                  background: '#004a82',
                  color: '#fff',
                  padding: '12px 22px',
                  borderRadius: 999,
                  fontWeight: 700,
                  textDecoration: 'none',
                }}
              >
                Food &amp; Local Resources →
              </Link>
            </p>
            <p style={{ fontSize: 14, marginBottom: 0 }}>
              We cannot promise aid from any listing. For utility or bill help, call NC 211 (dial
              2-1-1). If you tell us what you need, we reply within 2 business days.
            </p>
          </section>
          <section
            aria-label="Emergency help"
            style={{
              border: '2px solid #b91c1c',
              borderRadius: 16,
              padding: 20,
              margin: '28px 0',
              background: '#fef2f2',
              color: '#334155',
            }}
          >
            <h2 style={{ marginTop: 0, color: '#002f52' }}>Emergency help</h2>
            <p style={{ margin: '4px 0' }}>
              Emergency — if you or someone else is in immediate danger:{' '}
              <a href="tel:911">Call 911</a>
            </p>
            <p style={{ margin: '4px 0' }}>
              Emotional crisis: <a href="tel:988">Call or text 988</a> for the Suicide and Crisis
              Lifeline, available 24 hours a day.
            </p>
          </section>
          <section
            aria-label="Request help from the church"
            style={{
              margin: '36px 0',
              background: '#FFFFFF',
              color: '#334155',
              border: '1px solid #DCE8F2',
              borderRadius: 16,
              padding: 20,
            }}
          >
            <h2 style={{ marginTop: 0, color: '#002f52' }}>Request help from the church</h2>
            <p>
              Tell us what you need using our request form, or contact the church directly at{' '}
              <a href="tel:+13364023351">336-402-3351</a> or{' '}
              <a href="mailto:anbmins@gmail.com">anbmins@gmail.com</a>.
            </p>
            <p>
              <a
                href={FORM_URL}
                data-analytics-event="need_help_form"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-block',
                  background: '#004a82',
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
              Canned food may be available at any time, but please contact us first so we can
              arrange a pickup time. Other help depends on availability and donations, and we cannot
              promise to pay bills. If we cannot meet a need directly, we will try to connect you
              with a local resource that can.
            </p>
          </section>
          <section aria-label="Community resources">
            <h2 style={{ color: '#FFFFFF' }}>Community resources</h2>
            <p style={{ color: '#DCE8F2' }}>
              Phone numbers and websites were checked against official sources on December 18, 2026.
              Programs, eligibility, and funding change, so please call to confirm before you
              travel.
            </p>
            <ul style={{ listStyle: 'none', padding: 0, display: 'grid', gap: 16 }}>
              {resources.map((resource) => (
                <li
                  key={resource.name}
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
                    {resource.category}
                  </p>
                  <h3 style={{ margin: '0 0 6px', color: '#002f52' }}>{resource.name}</h3>
                  <p style={{ margin: '0 0 8px' }}>{resource.detail}</p>
                  <p
                    style={{
                      margin: 0,
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: '4px 20px',
                    }}
                  >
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
                    <a
                      href={resource.websiteHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        fontWeight: 700,
                        display: 'inline-flex',
                        alignItems: 'center',
                        minHeight: 44,
                      }}
                    >
                      {resource.websiteLabel}
                    </a>
                  </p>
                </li>
              ))}
            </ul>
          </section>
          <p style={{ marginTop: 36 }}>
            <Link href="/" style={{ color: '#EFE3AF', fontWeight: 700 }}>
              Back to the home page
            </Link>
          </p>
        </main>
      </div>
    </>
  )
}
