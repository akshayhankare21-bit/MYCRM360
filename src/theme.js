// Colour palette — identical to the live mycrm360.in site.
export const v = {
  bg: '#f0f4ff',
  bgDeep: '#0a1628',
  bgDeepAlt: '#0d1f3c',
  surface: '#ffffff',
  surfaceBlue: '#e8effe',
  blue: '#1a56db',
  blueLight: '#2563eb',
  blueBright: '#3b82f6',
  blueSoft: 'rgba(59,130,246,0.10)',
  border: '#dbeafe',
  red: '#ef4444',
  redSoft: 'rgba(239,68,68,0.10)',
  green: '#059669',
  greenSoft: 'rgba(5,150,105,0.10)',
  textDark: '#0f172a',
  textMid: '#334155',
  textDim: '#64748b',
  textLight: '#f0f6ff',
}

export const WA_NUMBER = '917218181914'
export const waLink = (text) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`
export const DEMO_LINK = waLink('I want to book a demo')
export const TRIAL_LINK = 'mailto:support@mycrm360.in?subject=Free%20Trial%20Request'
export const LOGIN_LINK = 'https://admin.mycrm360.in'
