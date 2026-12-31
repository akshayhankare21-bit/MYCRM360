// Used only at build time, by scripts/prerender.mjs.
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'

export { ROUTES, SITE } from './routes'
// eslint-disable-next-line react-refresh/only-export-components -- never loaded in a browser
export const render = (route) => renderToString(<StrictMode>{route.element}</StrictMode>)
