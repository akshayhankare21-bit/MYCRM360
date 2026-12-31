// Shared links used across the site.
export const WA_NUMBER = '917218181914'
export const waLink = (text) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`
// Opens the form page. `interest` is a key of INTERESTS in leads.js.
export const startLink = (interest) => `/start/?for=${interest}`
export const DEMO_LINK = startLink('demo')
export const TRIAL_LINK = startLink('trial')
export const LOGIN_LINK = 'https://admin.mycrm360.in'
