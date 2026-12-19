// Stats, SMS offer, Results, About, final CTA, footer and toast — content unchanged from the live site.
import { useEffect } from 'react'
import { v, DEMO_LINK, TRIAL_LINK, LOGIN_LINK } from '../theme'
import { Badge, Section, GridBg, Logo } from './common'
import { useFadeIn } from '../useFadeIn'

const STATS = [
  { num: '500+', label: 'Institutes Using myCRM360' },
  { num: '10.5K+', label: 'Students Managed' },
  { num: '98%', label: 'Fee Collection Rate' },
  { num: '₹30Cr+', label: 'Fees Collected via Platform' },
]

export function Stats() {
  return (
    <div style={{ background: 'linear-gradient(135deg,#061020 0%,#0d1f3c 100%)', position: 'relative', overflow: 'hidden' }}>
      <GridBg />
      <div style={{ maxWidth: 1140, margin: '0 auto', padding: '64px 24px', position: 'relative', zIndex: 1 }}>
        <div className="stats-four" style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16 }}>
          {STATS.map((s) => (
            <div key={s.label} className="stat-box" style={{ background: 'rgba(59,130,246,0.09)', border: '1px solid rgba(96,165,250,0.22)', borderRadius: 18, padding: '28px 24px', textAlign: 'center' }}>
              <div className="stat-num" style={{ fontFamily: 'Fraunces,serif', fontSize: 'clamp(28px,3.5vw,42px)', fontWeight: 900, color: '#60a5fa', lineHeight: 1, transition: 'color .22s' }}>{s.num}</div>
              <div className="stat-label" style={{ fontSize: 14, color: 'rgba(147,197,253,0.6)', marginTop: 8, fontWeight: 600, transition: 'color .22s' }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

const SMS_USES = [
  { icon: '👋', title: 'Welcome All Students', desc: 'Send a warm welcome message to every student when they join. Make them feel valued from Day 1.', count: '~100 messages' },
  { icon: '💰', title: 'Fee Due Reminders', desc: 'Send multiple fee reminders to parents before the due date. Reduce defaults without a single call.', count: '~2,000 messages' },
  { icon: '📝', title: 'Test Result Alerts', desc: 'Notify parents about test scores instantly. Build trust and keep them engaged with your institute.', count: '~1,500 messages' },
  { icon: '📅', title: 'Schedule Updates', desc: 'Announce batch timings, holidays, or exam dates to all parents in one click.', count: '~1,400 messages' },
]

export function SmsOffer() {
  const ref = useFadeIn()
  return (
    <div ref={ref} className="fade-up" style={{ background: 'linear-gradient(135deg,#022c22 0%,#064e3b 60%,#022c22 100%)', position: 'relative', overflow: 'hidden' }}>
      <GridBg opacity={0.08} color="5,150,105" />
      <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 700, height: 350, borderRadius: '50%', background: 'radial-gradient(ellipse,rgba(5,150,105,0.18) 0%,transparent 70%)', pointerEvents: 'none' }} />
      <div style={{ maxWidth: 1140, margin: '0 auto', padding: '88px 24px', position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 28 }}>
          <div className="sms-pulse" style={{ display: 'inline-flex', alignItems: 'center', gap: 10, background: 'rgba(5,150,105,0.2)', border: '1.5px solid rgba(5,150,105,0.5)', borderRadius: 99, padding: '8px 20px' }}>
            <span style={{ width: 9, height: 9, borderRadius: '50%', background: '#34d399', display: 'block' }} />
            <span style={{ fontSize: 13, fontWeight: 800, color: '#34d399', letterSpacing: '0.07em', textTransform: 'uppercase' }}>Exclusive Intro Offer — Starter Plan Only</span>
          </div>
        </div>
        <h2 style={{ fontFamily: 'Fraunces,serif', fontSize: 'clamp(28px,4.8vw,56px)', fontWeight: 900, letterSpacing: '-0.025em', lineHeight: 1.1, color: '#f0fdf4', textAlign: 'center', marginBottom: 14 }}>
          🎁 5,000 FREE SMS —{' '}
          <span style={{ background: 'linear-gradient(90deg,#34d399,#6ee7b7)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Just for Month 1</span>
        </h2>
        <p style={{ textAlign: 'center', fontSize: 17, color: '#6ee7b7', maxWidth: 540, margin: '0 auto 52px', lineHeight: 1.7 }}>
          On top of your regular 500 SMS/month, every new Starter subscriber gets<strong style={{ color: '#a7f3d0' }}> 5,000 bonus SMS in month 1</strong>. That's<strong style={{ color: '#a7f3d0' }}> 5,500 SMS total</strong> to make a stunning first impression.
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: 16, marginBottom: 48 }}>
          {SMS_USES.map((u) => (
            <div
              key={u.title}
              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(52,211,153,0.2)', borderRadius: 20, padding: '24px 22px', backdropFilter: 'blur(8px)', transition: 'all .22s ease' }}
              onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(5,150,105,0.12)'; e.currentTarget.style.borderColor = 'rgba(52,211,153,0.5)'; e.currentTarget.style.transform = 'translateY(-3px)' }}
              onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; e.currentTarget.style.borderColor = 'rgba(52,211,153,0.2)'; e.currentTarget.style.transform = 'translateY(0)' }}
            >
              <div style={{ fontSize: 32, marginBottom: 12 }}>{u.icon}</div>
              <div style={{ fontFamily: 'Fraunces,serif', fontSize: 17, fontWeight: 800, color: '#f0fdf4', marginBottom: 8 }}>{u.title}</div>
              <p style={{ fontSize: 13.5, color: '#6ee7b7', lineHeight: 1.65, marginBottom: 14 }}>{u.desc}</p>
              <div style={{ display: 'inline-block', background: 'rgba(52,211,153,0.15)', border: '1px solid rgba(52,211,153,0.3)', borderRadius: 99, padding: '3px 10px', fontSize: 11, fontWeight: 800, color: '#34d399' }}>{u.count}</div>
            </div>
          ))}
        </div>
        <div style={{ background: 'rgba(52,211,153,0.1)', border: '1.5px solid rgba(52,211,153,0.35)', borderRadius: 20, padding: '28px 36px', textAlign: 'center', maxWidth: 620, margin: '0 auto 44px' }}>
          <div style={{ fontSize: 13, fontWeight: 800, color: '#34d399', letterSpacing: '0.07em', textTransform: 'uppercase', marginBottom: 10 }}>Month 1 Total</div>
          <div style={{ fontFamily: 'Fraunces,serif', fontSize: 'clamp(36px,5vw,60px)', fontWeight: 900, color: '#f0fdf4', lineHeight: 1, marginBottom: 8 }}>5,500 SMS</div>
          <div style={{ fontSize: 15, color: '#6ee7b7', fontWeight: 600 }}>500 regular + 5,000 intro bonus — the most powerful first month in the industry</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <a href="mailto:support@mycrm360.in?subject=Starter%20Trial%20Request" className="btn-primary" style={{ fontSize: 17, padding: '18px 40px', background: '#059669', boxShadow: '0 8px 36px rgba(5,150,105,0.45)' }}>🚀 Claim Your 5,000 SMS — Start Free Trial</a>
          <p style={{ fontSize: 13, color: 'rgba(110,231,183,0.5)', marginTop: 14, fontWeight: 600 }}>Available for new Starter plan subscribers only · One-time credit · No credit card required</p>
        </div>
      </div>
    </div>
  )
}

const CHANGES = [
  { icon: '💰', text: 'Fee collection becomes consistent and predictable' },
  { icon: '⚡', text: 'Admin workload reduces drastically' },
  { icon: '📊', text: 'Staff accountability improves' },
  { icon: '📝', text: 'Test papers in minutes, not late nights' },
  { icon: '🤝', text: 'Parents trust your system more' },
  { icon: '🔢', text: 'You finally know your real numbers' },
]

export function Results() {
  return (
    <div style={{ background: v.bg }} id="results">
      <Section>
        <div className="results-two-col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'center' }}>
          <div>
            <Badge>What Changes</Badge>
            <h2 style={{ fontFamily: 'Fraunces,serif', fontSize: 'clamp(26px,4vw,46px)', fontWeight: 900, letterSpacing: '-0.02em', lineHeight: 1.12, color: v.textDark, marginBottom: 32 }}>
              What Changes After You Start Using <span style={{ color: v.blue }}>myCRM360</span>
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {CHANGES.map((c) => (
                <div key={c.text} className="result-item" style={{ background: v.surface, border: `1.5px solid ${v.border}`, borderRadius: 14, padding: '16px 20px', display: 'flex', alignItems: 'center', gap: 16, boxShadow: '0 2px 8px rgba(26,86,219,0.04)' }}>
                  <span style={{ fontSize: 22 }}>{c.icon}</span>
                  <span style={{ fontSize: 15, color: v.textDark, fontWeight: 600 }}>{c.text}</span>
                  <div style={{ marginLeft: 'auto', width: 22, height: 22, borderRadius: '50%', background: v.greenSoft, border: `1px solid ${v.green}33`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <span style={{ fontSize: 11, color: v.green, fontWeight: 900 }}>✓</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ position: 'relative' }}>
            <div style={{ position: 'absolute', inset: -3, borderRadius: 26, background: 'linear-gradient(135deg,#1a56db,#3b82f6,#93c5fd44)', zIndex: 0 }} />
            <div style={{ position: 'relative', zIndex: 1, background: v.bgDeep, borderRadius: 23, padding: 40 }}>
              <div style={{ fontSize: 44, marginBottom: 18 }}>⚖️</div>
              <h3 style={{ fontFamily: 'Fraunces,serif', fontSize: 24, fontWeight: 900, color: v.textLight, marginBottom: 14, letterSpacing: '-0.02em' }}>The Hard Truth</h3>
              <p style={{ fontSize: 16, color: '#93c5fd', lineHeight: 1.75, marginBottom: 30 }}>
                This is the difference between running a coaching <em style={{ color: 'rgba(147,197,253,0.45)' }}>class</em> and running a proper <span style={{ color: '#60a5fa', fontWeight: 800 }}>institution.</span>
              </p>
              <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: 26, display: 'flex', gap: 36, marginBottom: 30 }}>
                <div>
                  <div style={{ fontSize: 11, color: 'rgba(147,197,253,0.4)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 10 }}>Before</div>
                  <div style={{ fontSize: 14, color: '#f87171', fontWeight: 600, lineHeight: 1.8 }}>❌ Chaos<br />❌ Guesswork<br />❌ Lost revenue</div>
                </div>
                <div style={{ width: 1, background: 'rgba(255,255,255,0.08)' }} />
                <div>
                  <div style={{ fontSize: 11, color: 'rgba(147,197,253,0.4)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 10 }}>After</div>
                  <div style={{ fontSize: 14, color: '#4ade80', fontWeight: 600, lineHeight: 1.8 }}>✅ Control<br />✅ Clarity<br />✅ Growth</div>
                </div>
              </div>
              <a href={DEMO_LINK} target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ display: 'inline-flex' }}>👉 Book Free Demo</a>
            </div>
          </div>
        </div>
      </Section>
    </div>
  )
}

export function About() {
  return (
    <div style={{ background: `linear-gradient(180deg,${v.surfaceBlue} 0%,${v.bg} 100%)` }} id="about">
      <Section>
        <div className="about-two-col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'center' }}>
          <div>
            <div style={{ background: 'linear-gradient(135deg,#0d1f3c,#061020)', border: '1.5px solid rgba(96,165,250,0.2)', borderRadius: 24, padding: 40, position: 'relative', overflow: 'hidden', boxShadow: '0 20px 60px rgba(10,22,40,0.3)' }}>
              <div style={{ position: 'absolute', top: -50, right: -50, width: 200, height: 200, borderRadius: '50%', background: 'radial-gradient(circle,rgba(59,130,246,0.2) 0%,transparent 70%)' }} />
              <div style={{ fontSize: 52, marginBottom: 18 }}>🏫</div>
              <div style={{ fontFamily: 'Fraunces,serif', fontSize: 34, fontWeight: 900, color: v.textLight, lineHeight: 1.1, marginBottom: 24 }}>
                Built from the<br />
                <span style={{ background: 'linear-gradient(90deg,#60a5fa,#93c5fd)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>inside out.</span>
              </div>
              <div style={{ background: 'rgba(59,130,246,0.12)', border: '1px solid rgba(96,165,250,0.25)', borderRadius: 16, padding: '20px 24px', marginBottom: 20 }}>
                <p style={{ fontSize: 15, color: '#93c5fd', lineHeight: 1.7, fontStyle: 'italic' }}>
                  "We didn't guess the problems.<br /><strong style={{ color: '#60a5fa' }}>We solved them.</strong>"
                </p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 14 }}>
                  <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'linear-gradient(135deg,#1a56db,#3b82f6)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Fraunces,serif', fontWeight: 900, color: '#fff', fontSize: 16 }}>M</div>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 700, color: v.textLight }}>myCRM360 Team</div>
                    <div style={{ fontSize: 11, color: 'rgba(147,197,253,0.5)' }}>Coaching Institute Operators</div>
                  </div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {['Real Problems', 'Real Solutions', 'Made in India'].map((t) => (
                  <div key={t} style={{ background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(96,165,250,0.2)', borderRadius: 99, padding: '5px 12px', fontSize: 12, color: '#93c5fd', fontWeight: 600 }}>✦ {t}</div>
                ))}
              </div>
            </div>
          </div>
          <div>
            <Badge>About Us</Badge>
            <h2 style={{ fontFamily: 'Fraunces,serif', fontSize: 'clamp(26px,3.8vw,44px)', fontWeight: 900, letterSpacing: '-0.02em', lineHeight: 1.12, color: v.textDark, marginBottom: 22 }}>
              Built by Someone Who Actually <span style={{ color: v.blue }}>Runs a Coaching Institute</span>
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginBottom: 32 }}>
              <p style={{ fontSize: 16, color: v.textMid, lineHeight: 1.75 }}>
                This is not generic software built by outsiders. myCRM360 is designed based on <strong style={{ color: v.textDark }}>real problems faced daily</strong> in coaching institutes — from admissions to fee collection to staff management.
              </p>
              <p style={{ fontSize: 16, color: v.textMid, lineHeight: 1.75 }}>Every feature exists because someone in the classroom felt the pain of not having it.</p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 36 }}>
              {['Designed for Indian coaching institutes', 'Bilingual support (English + Regional)', 'No tech team required — simple & intuitive', 'Dedicated onboarding & support'].map((t) => (
                <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ width: 24, height: 24, borderRadius: 8, background: v.blueSoft, border: `1px solid ${v.blue}22`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <span style={{ fontSize: 12, color: v.blue, fontWeight: 900 }}>✓</span>
                  </div>
                  <span style={{ fontSize: 15, color: v.textMid, fontWeight: 500 }}>{t}</span>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
              <a href={DEMO_LINK} target="_blank" rel="noopener noreferrer" className="btn-primary">👉 Book Free Demo</a>
              <a href={TRIAL_LINK} className="btn-outline">🚀 Start Free Trial</a>
            </div>
          </div>
        </div>
      </Section>
    </div>
  )
}

export function FinalCta() {
  return (
    <div style={{ background: 'linear-gradient(135deg,#061020 0%,#0d1f3c 60%,#061020 100%)', position: 'relative', overflow: 'hidden' }}>
      <GridBg opacity={0.06} />
      <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 800, height: 400, borderRadius: '50%', background: 'radial-gradient(ellipse,rgba(26,86,219,0.15) 0%,transparent 70%)', pointerEvents: 'none' }} />
      <div style={{ maxWidth: 1140, margin: '0 auto', padding: '96px 24px', textAlign: 'center', position: 'relative', zIndex: 1 }}>
        <Badge dark>Ready to Start?</Badge>
        <h2 style={{ fontFamily: 'Fraunces,serif', fontSize: 'clamp(30px,5vw,58px)', fontWeight: 900, letterSpacing: '-0.025em', lineHeight: 1.1, color: v.textLight, marginBottom: 18 }}>
          Stop managing with <span style={{ textDecoration: 'line-through', color: 'rgba(147,197,253,0.3)' }}>memory & WhatsApp.</span>
          <br />
          Start running with <span style={{ background: 'linear-gradient(90deg,#60a5fa,#93c5fd)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>myCRM360.</span>
        </h2>
        <p style={{ fontSize: 18, color: '#93c5fd', maxWidth: 460, margin: '0 auto 40px' }}>Join 500+ institutes that already made the switch.</p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 16, flexWrap: 'wrap' }}>
          <a href={DEMO_LINK} target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ fontSize: 17, padding: '18px 36px', boxShadow: '0 8px 36px rgba(26,86,219,0.55)' }}>👉 Book Free Demo</a>
          <a href={TRIAL_LINK} className="btn-outline-light" style={{ fontSize: 17, padding: '17px 36px' }}>🚀 Start Free Trial</a>
        </div>
      </div>
    </div>
  )
}

const FOOTER_COLS = [
  {
    heading: 'Product',
    links: [
      { label: 'Features', href: '#features' },
      { label: 'Test Prep', href: '#test-prep' },
      { label: 'Parent App', href: '#parent-app' },
      { label: 'Pricing', href: '#pricing' },
      { label: 'Free Trial', href: TRIAL_LINK },
      { label: 'Book Demo', href: DEMO_LINK },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'About Us', href: '#about' },
      { label: 'Contact', href: 'mailto:support@mycrm360.in' },
    ],
  },
  {
    heading: 'Support',
    links: [
      { label: 'Help Center', href: 'mailto:support@mycrm360.in' },
      { label: 'Onboarding', href: 'https://wa.me/917218181914?text=I%20need%20onboarding%20help' },
      { label: 'WhatsApp Support', href: 'https://wa.me/917218181914' },
      { label: 'Privacy Policy', href: '/privacy-policy.html' },
      { label: 'Terms & Conditions', href: '/terms-and-conditions.html' },
      { label: 'Refund Policy', href: '/refund-cancellation-policy.html' },
    ],
  },
]

export function Footer() {
  return (
    <footer style={{ background: '#040d1a', borderTop: '1px solid rgba(96,165,250,0.1)' }}>
      <div style={{ maxWidth: 1140, margin: '0 auto', padding: '52px 24px 28px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 48, marginBottom: 44, flexWrap: 'wrap' }}>
          <div style={{ maxWidth: 280 }}>
            <div style={{ marginBottom: 16 }}><Logo size={36} font={18} /></div>
            <p style={{ fontSize: 14, color: 'rgba(147,197,253,0.5)', lineHeight: 1.75 }}>The complete management system for coaching institutes. Built by educators, for educators.</p>
          </div>
          <div style={{ display: 'flex', gap: 56, flexWrap: 'wrap' }}>
            {FOOTER_COLS.map((col) => (
              <div key={col.heading}>
                <div style={{ fontSize: 11, fontWeight: 700, color: 'rgba(147,197,253,0.4)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 16 }}>{col.heading}</div>
                {col.links.map((l) => (
                  <div key={l.label} style={{ marginBottom: 10 }}>
                    <a
                      href={l.href}
                      target={l.href.startsWith('http') ? '_blank' : undefined}
                      rel="noopener noreferrer"
                      style={{ fontSize: 14, color: 'rgba(147,197,253,0.55)', textDecoration: 'none', transition: 'color .15s' }}
                      onMouseEnter={(e) => (e.target.style.color = '#60a5fa')}
                      onMouseLeave={(e) => (e.target.style.color = 'rgba(147,197,253,0.55)')}
                    >
                      {l.label}
                    </a>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
        <div style={{ borderTop: '1px solid rgba(96,165,250,0.08)', paddingTop: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <p style={{ fontSize: 13, color: 'rgba(147,197,253,0.3)' }}>© {new Date().getFullYear()} myCRM360. All rights reserved. Made with ❤️ in India.</p>
          <a href={LOGIN_LINK} className="btn-ghost">🔐 Institute Login</a>
        </div>
      </div>
    </footer>
  )
}

export function Toast({ toast, onClose }) {
  useEffect(() => {
    if (!toast) return
    const t = setTimeout(onClose, 5000)
    return () => clearTimeout(t)
  }, [toast, onClose])
  if (!toast) return null
  const ok = toast.type === 'success'
  return (
    <div style={{ position: 'fixed', bottom: 28, right: 28, zIndex: 9999, background: ok ? 'linear-gradient(135deg,#022c22,#064e3b)' : 'linear-gradient(135deg,#1c0a0a,#450a0a)', border: `1.5px solid ${ok ? 'rgba(52,211,153,0.4)' : 'rgba(239,68,68,0.4)'}`, borderRadius: 18, padding: '20px 24px', maxWidth: 360, boxShadow: `0 20px 60px ${ok ? 'rgba(5,150,105,0.35)' : 'rgba(239,68,68,0.25)'}`, animation: 'slide-in .4s ease forwards', display: 'flex', gap: 14, alignItems: 'flex-start' }}>
      <div style={{ fontSize: 28, lineHeight: 1 }}>{ok ? '✅' : '❌'}</div>
      <div style={{ flex: 1 }}>
        <div style={{ fontFamily: "'Fraunces',serif", fontWeight: 900, fontSize: 16, color: ok ? '#a7f3d0' : '#fca5a5', marginBottom: 4 }}>{ok ? 'Payment Successful!' : 'Payment Failed'}</div>
        <div style={{ fontSize: 13, color: ok ? '#6ee7b7' : '#f87171', lineHeight: 1.55 }}>{toast.message}</div>
        {ok && toast.paymentId && (
          <div style={{ marginTop: 8, fontSize: 11, color: 'rgba(110,231,183,0.6)', fontWeight: 600 }}>Payment ID: {toast.paymentId}</div>
        )}
      </div>
      <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.4)', fontSize: 18, lineHeight: 1, padding: 0 }}>✕</button>
    </div>
  )
}
