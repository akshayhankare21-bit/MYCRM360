import { useEffect, useState } from 'react'
import { DEMO_LINK, LOGIN_LINK } from '../theme'
import { Logo } from './common'

const NAV_ITEMS = [
  { label: 'Features', href: '#features' },
  { label: 'Test Prep', href: '#test-prep' },
  { label: 'Parent App', href: '#parent-app' },
  { label: 'Modules', href: '#modules' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'About', href: '#about' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        background: scrolled || open ? 'rgba(6,16,32,0.96)' : 'rgba(10,22,40,0.75)',
        backdropFilter: 'blur(20px)',
        borderBottom: `1px solid ${scrolled ? 'rgba(255,255,255,0.08)' : 'transparent'}`,
        transition: 'all .3s ease',
      }}
    >
      <div style={{ maxWidth: 1140, margin: '0 auto', padding: '0 24px', height: 68, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <a href="#" style={{ textDecoration: 'none' }} aria-label="myCRM360 home"><Logo /></a>
        <div className="nav-links" style={{ display: 'flex', gap: 30 }}>
          {NAV_ITEMS.map((n) => (
            <a key={n.href} href={n.href} className="nav-link">{n.label}</a>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <a href={LOGIN_LINK} className="btn-ghost nav-login">🔐 Login</a>
          <a href={DEMO_LINK} target="_blank" rel="noopener noreferrer" className="btn-primary nav-demo" style={{ padding: '10px 20px', fontSize: 14 }}>Book Demo</a>
          <button className="menu-btn" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>{open ? '✕' : '☰'}</button>
        </div>
      </div>
      {open && (
        <div className="mobile-menu" style={{ paddingBottom: 12 }}>
          {NAV_ITEMS.map((n) => (
            <a key={n.href} href={n.href} onClick={() => setOpen(false)}>{n.label}</a>
          ))}
          <a href={LOGIN_LINK}>🔐 Institute Login</a>
          <div style={{ padding: '12px 24px 4px' }}>
            <a href={DEMO_LINK} target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '12px 20px', border: 'none' }}>👉 Book Free Demo</a>
          </div>
        </div>
      )}
    </nav>
  )
}
