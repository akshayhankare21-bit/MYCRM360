import { v, DEMO_LINK, TRIAL_LINK } from '../theme'
import { Badge, GridBg } from './common'

const DASH_TILES = [
  { label: 'Fee Collected', val: '₹30Cr', color: '#22c55e', icon: '💰' },
  { label: 'Active Students', val: '10,500', color: '#60a5fa', icon: '🎓' },
  { label: 'Attendance', val: '91%', color: '#f59e0b', icon: '📋' },
  { label: 'Pending Dues', val: '₹2.7Cr', color: '#f87171', icon: '⏳' },
]

const ACTIVITY = [
  { name: 'Arjun Sharma', action: 'Fee paid ✓', color: '#4ade80' },
  { name: 'Priya Patel', action: 'Absent — SMS sent', color: '#f87171' },
  { name: 'Rahul Verma', action: 'JEE mock: 212/300', color: '#60a5fa' },
]

export default function Hero() {
  return (
    <div style={{ background: 'linear-gradient(160deg,#061020 0%,#0d1f3c 55%,#0a1628 100%)', position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center', overflow: 'hidden', paddingTop: 68 }}>
      <GridBg size={56} />
      <div style={{ position: 'absolute', top: '10%', left: '-5%', width: 600, height: 600, borderRadius: '50%', background: 'radial-gradient(circle,rgba(26,86,219,0.18) 0%,transparent 65%)', pointerEvents: 'none', animation: 'float 9s ease-in-out infinite' }} />
      <div style={{ position: 'absolute', bottom: '5%', right: '-5%', width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle,rgba(59,130,246,0.12) 0%,transparent 65%)', pointerEvents: 'none', animation: 'float 12s ease-in-out infinite reverse' }} />

      <div style={{ maxWidth: 1140, margin: '0 auto', padding: '60px 24px', position: 'relative', zIndex: 1, width: '100%' }}>
        <div className="hero-two-col" style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: 60, alignItems: 'center' }}>
          <div style={{ animation: 'slide-in .9s ease forwards' }}>
            <Badge dark>For Coaching Institutes Across India</Badge>
            <h1 style={{ fontFamily: 'Fraunces,serif', fontSize: 'clamp(34px,5.5vw,66px)', fontWeight: 900, lineHeight: 1.08, letterSpacing: '-0.02em', marginBottom: 22, color: '#f0f6ff' }}>
              Run Your Coaching Institute{' '}
              <span style={{ background: 'linear-gradient(90deg,#60a5fa,#3b82f6,#93c5fd,#60a5fa)', backgroundSize: '200% auto', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', animation: 'shimmer 3s linear infinite' }}>
                Like a Business,
              </span>{' '}
              Not a Mess
            </h1>
            <p style={{ fontSize: 'clamp(15px,2vw,18px)', color: '#93c5fd', lineHeight: 1.7, marginBottom: 12, maxWidth: 560 }}>
              Admissions, fees, biometric attendance, JEE/NEET/MHT-CET test papers and a parent app — all in one system designed specifically for coaching institutes.
            </p>
            <p style={{ fontSize: 14, color: 'rgba(147,197,253,0.6)', marginBottom: 40, maxWidth: 520 }}>
              Increase fee collection. Eliminate manual work. Bring discipline and transparency to your institute.
            </p>
            <div className="hero-ctas" style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginBottom: 52 }}>
              <a href={DEMO_LINK} target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ fontSize: 16, padding: '16px 32px', boxShadow: '0 6px 28px rgba(26,86,219,0.55)' }}>👉 Book Free Demo</a>
              <a href={TRIAL_LINK} className="btn-outline-light" style={{ fontSize: 16, padding: '15px 32px' }}>🚀 Start Free Trial</a>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 28, flexWrap: 'wrap', paddingTop: 28, borderTop: '1px solid rgba(255,255,255,0.08)' }}>
              {[['500+', 'Institutes'], ['10.5K+', 'Students'], ['₹30Cr+', 'Fees Collected']].map(([num, label]) => (
                <div key={label}>
                  <div style={{ fontFamily: 'Fraunces,serif', fontSize: 24, fontWeight: 900, color: '#60a5fa', lineHeight: 1 }}>{num}</div>
                  <div style={{ fontSize: 12, color: 'rgba(147,197,253,0.6)', marginTop: 3 }}>{label}</div>
                </div>
              ))}
              <div style={{ height: 32, width: 1, background: 'rgba(255,255,255,0.1)' }} />
              <span style={{ fontSize: 13, color: 'rgba(147,197,253,0.6)' }}>✦ Trusted across India</span>
            </div>
          </div>

          <div style={{ animation: 'float 7s ease-in-out infinite', display: 'flex', justifyContent: 'center' }}>
            <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(96,165,250,0.2)', borderRadius: 24, padding: 28, width: '100%', maxWidth: 380, backdropFilter: 'blur(10px)', boxShadow: '0 24px 80px rgba(0,0,0,0.4),0 0 0 1px rgba(59,130,246,0.1)' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 18 }}>
                {DASH_TILES.map((t) => (
                  <div key={t.label} style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 14, padding: '14px 16px' }}>
                    <div style={{ fontSize: 18, marginBottom: 6 }}>{t.icon}</div>
                    <div style={{ fontFamily: 'Fraunces,serif', fontSize: 22, fontWeight: 800, color: t.color }}>{t.val}</div>
                    <div style={{ fontSize: 11, color: 'rgba(147,197,253,0.5)', marginTop: 2 }}>{t.label}</div>
                  </div>
                ))}
              </div>
              <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 14, padding: 16, marginBottom: 14 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                  <span style={{ fontSize: 13, color: 'rgba(147,197,253,0.8)', fontWeight: 600 }}>Monthly Fee Target</span>
                  <span style={{ fontSize: 13, color: '#60a5fa', fontWeight: 800 }}>87%</span>
                </div>
                <div style={{ background: 'rgba(255,255,255,0.08)', borderRadius: 6, height: 8, overflow: 'hidden' }}>
                  <div style={{ width: '87%', height: '100%', borderRadius: 6, background: 'linear-gradient(90deg,#1a56db,#60a5fa)' }} />
                </div>
              </div>
              {ACTIVITY.map((a, i) => (
                <div key={a.name} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '9px 0', borderBottom: i < ACTIVITY.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none' }}>
                  <span style={{ fontSize: 12, color: 'rgba(240,246,255,0.75)', fontWeight: 600 }}>{a.name}</span>
                  <span style={{ fontSize: 11, color: a.color, fontWeight: 700 }}>{a.action}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: 80, overflow: 'hidden' }}>
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }} preserveAspectRatio="none">
          <path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" fill={v.bg} />
        </svg>
      </div>
    </div>
  )
}
