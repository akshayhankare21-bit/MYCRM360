import { v } from '../theme'
import { Badge, Section, H2 } from './common'

const PROBLEMS = [
  { icon: '💸', text: 'Fees follow-up depends on memory or random calls' },
  { icon: '📋', text: 'Attendance is unreliable and manipulated' },
  { icon: '🧮', text: 'Staff salaries are calculated manually' },
  { icon: '📦', text: 'Student data is scattered across registers, Excel & WhatsApp' },
  { icon: '📞', text: 'Parents keep calling for basic updates' },
  { icon: '📝', text: 'Teachers spend nights typing and photocopying test papers' },
]

export function Problem() {
  return (
    <div style={{ background: v.bg }} id="problem">
      <Section>
        <div style={{ textAlign: 'center', marginBottom: 60 }}>
          <Badge>The Real Problem</Badge>
          <H2>
            If you're running your institute <span style={{ color: v.red }}>like this,</span>
            <br />
            you're losing money daily
          </H2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: 14, marginBottom: 48 }}>
          {PROBLEMS.map((p) => (
            <div key={p.text} className="problem-card" style={{ background: v.surface, border: `1.5px solid ${v.border}`, borderRadius: 18, padding: '20px 24px', display: 'flex', alignItems: 'flex-start', gap: 16, boxShadow: '0 2px 12px rgba(26,86,219,0.05)' }}>
              <div style={{ width: 46, height: 46, borderRadius: 14, background: v.redSoft, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, flexShrink: 0 }}>{p.icon}</div>
              <p style={{ fontSize: 15, color: v.textMid, lineHeight: 1.6, fontWeight: 500, paddingTop: 4 }}>{p.text}</p>
            </div>
          ))}
        </div>
        <div style={{ background: 'linear-gradient(135deg,#fef2f2,#fff1f1)', border: '1.5px solid rgba(239,68,68,0.22)', borderRadius: 20, padding: '32px 40px', textAlign: 'center', boxShadow: '0 4px 24px rgba(239,68,68,0.08)' }}>
          <p style={{ fontFamily: 'Fraunces,serif', fontSize: 'clamp(20px,3vw,32px)', fontWeight: 900, color: v.red, letterSpacing: '-0.02em' }}>This is not management. This is chaos.</p>
        </div>
      </Section>
    </div>
  )
}

const KNOW = ['Who has paid', 'Who is absent', 'Who is working', 'How much you are actually earning']

const FEATURES = [
  {
    icon: '🧑‍🏫', title: 'Biometric Attendance System', color: v.blue,
    points: [
      'Face ID & fingerprint devices — student check-in/check-out with real-time alerts to parents',
      'Staff attendance with zero manipulation, linked to payroll',
      'Holidays and Sundays never counted as absences',
    ],
    cta: 'Bring discipline and accountability automatically.',
  },
  {
    icon: '📢', title: 'Smart Communication System', color: '#0891b2',
    points: [
      'Absentee alerts, fee due reminders and test scores via SMS & WhatsApp',
      'Approved WhatsApp templates with parent consent tracking',
      'Full message log — see what was sent, to whom, and if it was delivered',
    ],
    cta: 'Keep parents informed without extra effort.',
  },
  {
    icon: '💰', title: 'Fee Management', color: '#059669',
    points: [
      'Fee structures by class, board and branch with instalment plans',
      'Automatic due reminders and pending-dues tracking',
      'Printed receipts and collection reports by branch',
    ],
    cta: 'Collect on time without awkward follow-up calls.',
  },
  {
    icon: '📝', title: 'Test Prep & AI Papers', color: '#7c3aed',
    points: [
      'Generate JEE Main, NEET & MHT-CET style papers in minutes',
      'Board-pattern papers for CBSE, ICSE & State Board',
      'Question-level marks and chapter-wise performance for every student',
    ],
    cta: 'Spend time teaching — not typing papers.',
    href: '#test-prep',
  },
]

export function Solution() {
  return (
    <div style={{ background: `linear-gradient(180deg,${v.surfaceBlue} 0%,${v.bg} 100%)` }} id="features">
      <Section>
        <div style={{ textAlign: 'center', marginBottom: 60 }}>
          <Badge>The Solution</Badge>
          <H2>
            One System. Full Control. <span style={{ color: v.blue }}>Zero Chaos.</span>
          </H2>
          <p style={{ fontSize: 18, color: v.textMid, maxWidth: 580, margin: '0 auto 36px' }}>myCRM360 brings your entire institute into a single platform — so you always know:</p>
          <div className="know-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, maxWidth: 540, margin: '0 auto 16px' }}>
            {KNOW.map((k) => (
              <div key={k} style={{ background: v.surface, border: `1.5px solid ${v.border}`, borderRadius: 14, padding: '14px 18px', display: 'flex', alignItems: 'center', gap: 10, boxShadow: '0 2px 8px rgba(26,86,219,0.06)' }}>
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: v.blue, flexShrink: 0 }} />
                <span style={{ fontSize: 14, fontWeight: 600, color: v.textDark }}>{k}</span>
              </div>
            ))}
          </div>
          <p style={{ fontSize: 14, color: v.textDim, fontWeight: 600 }}>No guesswork. No dependency on staff. Just clear control.</p>
        </div>
        <div className="solution-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
          {FEATURES.map((f) => (
            <div key={f.title} className="feature-card" style={{ background: v.surface, border: `1.5px solid ${v.border}`, borderRadius: 22, padding: 32, boxShadow: '0 4px 20px rgba(26,86,219,0.07)', display: 'flex', flexDirection: 'column' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 24 }}>
                <div style={{ width: 54, height: 54, borderRadius: 16, background: `linear-gradient(135deg,${f.color}18,${f.color}08)`, border: `1px solid ${f.color}22`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26 }}>{f.icon}</div>
                <h3 style={{ fontFamily: 'Fraunces,serif', fontSize: 20, fontWeight: 800, color: v.textDark, letterSpacing: '-0.015em' }}>{f.title}</h3>
              </div>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 22, flex: 1 }}>
                {f.points.map((p) => (
                  <li key={p} style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                    <div style={{ width: 22, height: 22, borderRadius: 7, background: `${f.color}14`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 1 }}>
                      <span style={{ fontSize: 11, color: f.color, fontWeight: 900 }}>✓</span>
                    </div>
                    <span style={{ fontSize: 14, color: v.textMid, lineHeight: 1.6 }}>{p}</span>
                  </li>
                ))}
              </ul>
              <div style={{ background: `${f.color}0d`, border: `1px solid ${f.color}28`, borderRadius: 12, padding: '12px 16px' }}>
                <p style={{ fontSize: 13, color: f.color, fontWeight: 700 }}>
                  👉 {f.href ? <a href={f.href} style={{ color: f.color }}>{f.cta}</a> : f.cta}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Section>
    </div>
  )
}
