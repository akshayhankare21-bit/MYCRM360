import { v, waLink } from '../theme'
import { Badge, Section, H2, Check } from './common'

const APP_FEATURES = [
  { icon: '📅', title: 'Daily attendance', desc: 'Present/absent calendar with in & out times from the biometric device. Holidays shown in advance.' },
  { icon: '📊', title: 'Test marks', desc: 'Every test score as soon as it’s entered, with progress over time.' },
  { icon: '💬', title: 'Teacher remarks', desc: 'Behaviour ratings and notes from teachers — parents see the full picture, not just marks.' },
  { icon: '💳', title: 'Fees', desc: 'Paid, pending and upcoming instalments in one place — no more “how much is left?” calls.' },
  { icon: '🙋', title: 'Queries to the institute', desc: 'Parents raise a question in the app; your staff reply from the CRM. Every query tracked.' },
  { icon: '🔔', title: 'Push notifications', desc: 'Instant alerts for new marks, query replies, missed attendance and holidays.' },
]

const BRANDING = [
  'Your institute’s name and logo on the Android home screen',
  'Your colours, tagline and contact details inside the app',
  'Change details in the CRM — installed apps update automatically',
  'Board past papers library for students, built in',
]

const Phone = () => (
  <div style={{ width: 270, borderRadius: 38, background: '#0a1628', padding: 10, boxShadow: '0 30px 80px rgba(10,22,40,0.35), 0 0 0 1px rgba(255,255,255,0.08) inset', margin: '0 auto', animation: 'float 8s ease-in-out infinite' }}>
    <div style={{ borderRadius: 30, overflow: 'hidden', background: v.bg }}>
      <div style={{ background: 'linear-gradient(135deg,#1a56db,#3b82f6)', padding: '22px 18px 18px', color: '#fff' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
          <div style={{ width: 34, height: 34, borderRadius: 10, background: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontFamily: 'Fraunces,serif' }}>S</div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 800 }}>Sunrise Classes</div>
            <div style={{ fontSize: 10.5, opacity: 0.8 }}>Your institute’s brand here</div>
          </div>
        </div>
        <div style={{ fontSize: 11, opacity: 0.85 }}>Good evening 👋</div>
        <div style={{ fontSize: 16, fontWeight: 800 }}>Aarav · Class 11 JEE</div>
      </div>
      <div style={{ padding: 12, display: 'grid', gap: 8 }}>
        <div style={{ background: '#fff7e6', border: '1px solid #f3d38f', borderRadius: 12, padding: '8px 10px', fontSize: 10.5, color: '#8a5a00', fontWeight: 700 }}>🎉 Holiday on Monday — Republic Day</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          {[['Attendance', '94%', '#059669'], ['Last test', '212/300', v.blue], ['Fees due', '₹4,500', '#ef4444'], ['Behaviour', '8.6/10', '#7c3aed']].map(([l, val, c]) => (
            <div key={l} style={{ background: '#fff', border: `1px solid ${v.border}`, borderRadius: 12, padding: '9px 10px' }}>
              <div style={{ fontSize: 9.5, color: v.textDim, fontWeight: 700 }}>{l}</div>
              <div style={{ fontSize: 15, fontWeight: 900, color: c, fontFamily: 'Fraunces,serif' }}>{val}</div>
            </div>
          ))}
        </div>
        <div style={{ background: '#fff', border: `1px solid ${v.border}`, borderRadius: 12, padding: '10px' }}>
          <div style={{ fontSize: 10, color: v.textDim, fontWeight: 800, marginBottom: 6 }}>THIS WEEK</div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            {['M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
              <div key={i} style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 9, color: v.textDim }}>{d}</div>
                <div style={{ width: 22, height: 22, borderRadius: 7, marginTop: 3, background: i === 3 ? '#fee2e2' : '#dcfce7', color: i === 3 ? '#ef4444' : '#059669', fontSize: 10, fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{i === 3 ? 'A' : 'P'}</div>
              </div>
            ))}
          </div>
        </div>
        <div style={{ background: '#fff', border: `1px solid ${v.border}`, borderRadius: 12, padding: '9px 10px', display: 'flex', gap: 8, alignItems: 'center' }}>
          <span style={{ fontSize: 16 }}>🔔</span>
          <div style={{ fontSize: 10.5, color: v.textMid, fontWeight: 600, lineHeight: 1.4 }}>New marks: Physics weekly test — 27/30</div>
        </div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-around', padding: '8px 0 12px', borderTop: `1px solid ${v.border}`, background: '#fff' }}>
        {['🏠', '📅', '📊', '💳', '💬'].map((i) => (<span key={i} style={{ fontSize: 15 }}>{i}</span>))}
      </div>
    </div>
  </div>
)

export default function ParentApp() {
  return (
    <div id="parent-app" style={{ background: `linear-gradient(180deg,${v.bg} 0%,${v.surfaceBlue} 100%)` }}>
      <Section>
        <div className="parent-two-col" style={{ display: 'grid', gridTemplateColumns: '0.8fr 1.2fr', gap: 56, alignItems: 'center' }}>
          <div className="parent-phone"><Phone /></div>
          <div>
            <Badge>New · Parent App</Badge>
            <H2 style={{ fontSize: 'clamp(28px,4vw,48px)' }}>
              Your Institute’s Own App — <span style={{ color: v.blue }}>In Every Parent’s Pocket</span>
            </H2>
            <p style={{ fontSize: 17, color: v.textMid, lineHeight: 1.7, marginBottom: 26 }}>
              Parents stop calling the office because everything they want to know is already on their phone — attendance, marks, remarks, fees and holidays. It carries <strong style={{ color: v.textDark }}>your</strong> name and logo, so it builds your brand, not ours.
            </p>
            <div className="exam-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 26 }}>
              {APP_FEATURES.map((f) => (
                <div key={f.title} className="feature-card" style={{ background: v.surface, border: `1.5px solid ${v.border}`, borderRadius: 16, padding: '16px 16px', boxShadow: '0 2px 10px rgba(26,86,219,0.05)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                    <span style={{ fontSize: 18 }}>{f.icon}</span>
                    <span style={{ fontSize: 14.5, fontWeight: 800, color: v.textDark }}>{f.title}</span>
                  </div>
                  <p style={{ fontSize: 13, color: v.textDim, lineHeight: 1.55 }}>{f.desc}</p>
                </div>
              ))}
            </div>
            <div style={{ background: v.bgDeep, borderRadius: 18, padding: '20px 22px', marginBottom: 26 }}>
              <div style={{ fontSize: 12, fontWeight: 800, color: '#93c5fd', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 12 }}>White-label — fully branded</div>
              <div style={{ display: 'grid', gap: 9 }}>
                {BRANDING.map((b) => (
                  <div key={b} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                    <Check color="#60a5fa" size={20} />
                    <span style={{ fontSize: 13.5, color: '#dbeafe', lineHeight: 1.55 }}>{b}</span>
                  </div>
                ))}
              </div>
            </div>
            <a href={waLink('I want a demo of the parent app')} target="_blank" rel="noopener noreferrer" className="btn-primary">📱 Get Your Branded Parent App</a>
          </div>
        </div>
      </Section>
    </div>
  )
}
