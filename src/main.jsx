import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { rememberVisit } from './leads'
import { findRoute, ROUTES } from './routes'
import './styles.css'

rememberVisit()

const root = document.getElementById('root')
const page = <StrictMode>{(findRoute(window.location.pathname) ?? ROUTES[0]).element}</StrictMode>
// Built pages arrive with their text already in place. `npm run dev` serves an empty one.
if (root.firstElementChild) hydrateRoot(root, page)
else createRoot(root).render(page)
