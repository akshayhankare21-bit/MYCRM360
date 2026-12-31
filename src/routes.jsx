// Every page of the site. scripts/prerender.mjs writes each one out as its own HTML file.
import { FEATURES } from './content/features'
import { MARATHI } from './content/marathi'
import Home from './pages/Home'
import Feature from './pages/Feature'
import Start from './pages/Start'

export const SITE = 'https://mycrm360.in'

export const ROUTES = [
  {
    path: '/',
    title: 'CRM for Coaching Institutes in India | MYCRM360.in',
    description: 'Biometric attendance, fees, admissions, JEE, NEET and MHT-CET test papers, online tests and your own parent app in one system. 7-day free trial.',
    element: <Home />,
  },
  {
    path: '/start/',
    title: 'Book a Free Demo or Start a Free Trial | MYCRM360.in',
    description: 'Ask for a free demo or a 7-day free trial of MYCRM360.in, the management software for coaching institutes. No card needed.',
    element: <Start />,
  },
  ...[...FEATURES, MARATHI].map((page) => ({
    path: page.path,
    title: page.title,
    description: page.description,
    lang: page.lang,
    translation: page.translation,
    crumb: page.navLabel,
    homeLabel: page.text?.home,
    element: <Feature page={page} />,
  })),
]

/** "/start", "/start/" and "/start/index.html" are the same page. Unknown addresses get undefined. */
export const findRoute = (pathname) => {
  const path = pathname.replace(/index\.html$/, '').replace(/\/?$/, '/')
  return ROUTES.find((r) => r.path === path)
}
