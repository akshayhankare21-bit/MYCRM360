// The demo/trial form: what it can ask for, and where it is sent.
import { waLink } from './theme'

const API = import.meta.env.VITE_CRM_API || 'https://api.mycrm360.in'

// Keys must match INTEREST_LABELS in the CRM (backend/src/utils/websiteLeads.ts).
export const INTERESTS = {
  demo: { title: 'Book a free demo', button: 'Book my free demo', ask: 'a free demo' },
  trial: { title: 'Start your free trial', button: 'Start my free trial', ask: 'the 7-day free trial' },
  offer: { title: 'Claim the Starter offer', ask: 'the Starter offer with 5,000 free SMS' },
  'annual-starter': { title: 'Starter plan, billed annually', ask: 'the Starter plan, billed annually' },
  'annual-growth': { title: 'Growth plan, billed annually', ask: 'the Growth plan, billed annually' },
  'annual-enterprise': { title: 'Enterprise plan, billed annually', ask: 'the Enterprise plan, billed annually' },
  enterprise: { title: 'Talk to us about Enterprise', ask: 'the Enterprise plan' },
  'test-papers': { title: 'See a live test paper demo', ask: 'a demo of the test paper generator' },
  'online-tests': { title: 'See online tests live', ask: 'a demo of online tests in the app' },
  'parent-app': { title: 'Get your branded parent app', ask: 'a demo of the parent app' },
}

export const STUDENT_RANGES = [['1-100', 'Up to 100'], ['101-500', '101 to 500'], ['501-2000', '501 to 2,000'], ['2000+', 'More than 2,000']]

export const interestFromUrl = () => {
  const key = new URLSearchParams(window.location.search).get('for')
  return Object.hasOwn(INTERESTS, key ?? '') ? key : 'demo'
}

const VISIT_KEY = 'mycrm360-visit'

/** Remembers how this visit began, because the address no longer shows it once they open another page. */
export function rememberVisit() {
  try {
    if (sessionStorage.getItem(VISIT_KEY)) return
    const q = new URLSearchParams(window.location.search)
    const outside = document.referrer && new URL(document.referrer).host !== window.location.host
    sessionStorage.setItem(VISIT_KEY, JSON.stringify({
      sourcePage: window.location.pathname,
      referrer: outside ? document.referrer : null,
      utmSource: q.get('utm_source'),
      utmMedium: q.get('utm_medium'),
      utmCampaign: q.get('utm_campaign'),
    }))
  } catch {
    // Storage is blocked in some private windows. The lead matters more than where it came from.
  }
}

function visit() {
  try {
    return JSON.parse(sessionStorage.getItem(VISIT_KEY)) ?? {}
  } catch {
    return {}
  }
}

export const leadWhatsApp = (form, interest) => waLink(
  `Hello, I am ${form.name} from ${form.instituteName}, ${form.city} (${form.studentRange} students). I would like ${INTERESTS[interest].ask}. My number is ${form.mobile}.`,
)

/** Resolves to null when saved, or { field, message } when the CRM refused it. Throws when it can't be reached. */
export async function sendLead(form, interest) {
  const res = await fetch(`${API}/api/public/leads`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...visit(), ...form, interest }),
    signal: AbortSignal.timeout(15000),
  })
  if (res.ok) return null
  if (res.status === 400) return res.json()
  throw new Error(`Lead not saved (${res.status})`)
}
