import { useEffect, useState } from 'react'
import { DEMO_LINK, TRIAL_LINK, LOGIN_LINK } from '../theme'
import Icon from './Icon'

const LINKS = [
  ['Product', '#product'],
  ['Test Prep', '#test-prep'],
  ['Parent App', '#parent-app'],
  ['Pricing', '#pricing'],
  ['FAQ', '#faq'],
]

export function Logo() {
  return (
    <a href="#" className="logo" aria-label="MYCRM360.in home">
      <span className="logo-mark">M</span>
      <span>MYCRM360<span>.in</span></span>
    </a>
  )
}

export function Nav() {
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 30)
    on()
    window.addEventListener('scroll', on)
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <header className={`nav ${solid || open ? 'solid' : ''}`}>
      <div className="wrap nav-in">
        <Logo />
        <nav className="nav-links" aria-label="Main">
          {LINKS.map(([l, h]) => <a key={h} href={h}>{l}</a>)}
        </nav>
        <div className="nav-cta">
          <a href={LOGIN_LINK} className="nav-login">Log in</a>
          <a href={DEMO_LINK} target="_blank" rel="noopener noreferrer" className="btn btn-pink btn-sm">Book a demo</a>
          <button className="menu-btn" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
            <Icon name={open ? 'x' : 'menu'} size={22} />
          </button>
        </div>
      </div>
      {open && (
        <div className="mobile-menu">
          {LINKS.map(([l, h]) => <a key={h} href={h} onClick={() => setOpen(false)}>{l}</a>)}
          <a href={LOGIN_LINK}>Institute log in</a>
          <a href={DEMO_LINK} target="_blank" rel="noopener noreferrer" className="btn btn-pink">Book a free demo</a>
        </div>
      )}
    </header>
  )
}

const FEED = [
  ['08:02', 'Aarav Mehta · in', 'SMS sent', 'ok'],
  ['08:05', 'Sneha Patil · in', 'SMS sent', 'ok'],
  ['08:30', 'Rohan Kulkarni', 'Absent · parent alerted', 'bad'],
  ['09:10', 'Fee received · ₹12,000', 'Receipt #2148', 'info'],
]

export function Hero() {
  return (
    <>
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Coaching institute management software</p>
            <h1 className="h-xl">Run your institute like a <b>business</b>, not a mess.</h1>
            <p className="lead">Biometric attendance, fees, JEE/NEET/MHT-CET test papers and your own parent app — in one system built by people who run a coaching institute.</p>
            <div className="hero-ctas">
              <a href={DEMO_LINK} target="_blank" rel="noopener noreferrer" className="btn btn-pink">Book a free demo <Icon name="arrow" size={18} /></a>
              <a href={TRIAL_LINK} className="btn btn-line">Start free trial</a>
            </div>
            <p className="hero-note">7-day free trial · No card needed · Onboarding included</p>
          </div>
          <div className="hero-shot">
            <div className="window" role="img" aria-label="MYCRM360.in dashboard showing fees, attendance and a live attendance feed">
              <div className="window-bar"><i /><i /><i /><em>admin.mycrm360.in</em><span className="win-note">Sample data</span></div>
              <div className="dash">
                <div className="dash-side">
                  {[['home', 'Dashboard', 1], ['users', 'Admissions'], ['finger', 'Attendance'], ['rupee', 'Fees'], ['doc', 'Tests'], ['chat', 'Messages'], ['chart', 'Reports']].map(([i, l, on]) => (
                    <span key={l} className={on ? 'on' : ''}><Icon name={i} size={15} />{l}</span>
                  ))}
                </div>
                <div className="dash-main">
                  <div className="kpis">
                    <div className="kpi"><small>Collected · Dec</small><b>₹18.4L</b> <em className="up">+12%</em></div>
                    <div className="kpi"><small>Pending dues</small><b>₹2.7L</b> <em className="down">42</em></div>
                    <div className="kpi"><small>Present today</small><b>91%</b> <em className="up">612</em></div>
                    <div className="kpi"><small>New enquiries</small><b>38</b> <em className="up">+9</em></div>
                  </div>
                  <div className="panel">
                    <h5>Fee collection <span>last 8 weeks</span></h5>
                    <div className="bars">
                      {[42, 55, 48, 70, 62, 78, 66, 88].map((h, i) => <div key={i} className={i === 7 ? 'hi' : ''} style={{ height: `${h}%` }} />)}
                    </div>
                  </div>
                  <div className="panel">
                    <h5>Live attendance <span>Wakad branch</span></h5>
                    <div className="feed">
                      {FEED.map(([t, n, s, c]) => (
                        <div key={t + n}><time>{t}</time><span>{n}</span><span className={`tag ${c}`}>{s}</span></div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="trust">
        <div className="wrap trust-in">
          {[['500+', 'Institutes'], ['11,000+', 'Students managed'], ['₹30Cr+', 'Fees collected'], ['98%', 'Fee collection rate']].map(([n, l]) => (
            <div key={l}><strong>{n}</strong><span>{l}</span></div>
          ))}
        </div>
      </div>
    </>
  )
}
