// Every page of the site. scripts/prerender.mjs writes each one out as its own HTML file.
import { FEATURES } from './content/features'
import Home from './pages/Home'
import Feature from './pages/Feature'
import Start from './pages/Start'

export const SITE = 'https://mycrm360.in'

export const ROUTES = [
  {
    path: '/',
    title: 'MYCRM360.in — CRM for Coaching Institutes | Attendance, Fees, JEE/NEET Test Papers & Parent App',
    description: 'Complete management system for coaching institutes: biometric attendance, fee management, SMS & WhatsApp alerts, AI test papers and online tests for JEE, NEET & MHT-CET, a branded parent app and multi-branch support.',
    element: <Home />,
  },
  {
    path: '/start/',
    title: 'Book a Free Demo or Start a Free Trial | MYCRM360.in',
    description: 'Ask for a free demo or a 7-day free trial of MYCRM360.in, the management software for coaching institutes. No card needed.',
    element: <Start />,
  },
  ...FEATURES.map((page) => ({ path: page.path, title: page.title, description: page.description, element: <Feature page={page} /> })),
]

/** "/start", "/start/" and "/start/index.html" are the same page. Unknown addresses get undefined. */
export const findRoute = (pathname) => {
  const path = pathname.replace(/index\.html$/, '').replace(/\/?$/, '/')
  return ROUTES.find((r) => r.path === path)
}
