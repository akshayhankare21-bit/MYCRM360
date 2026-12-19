import { v } from '../theme'
import { Badge, Section, H2 } from './common'

const GROUPS = [
  {
    title: 'Admissions & Enquiries', color: v.blue, icon: '🎯',
    items: [
      'Enquiry capture with source tracking',
      'Follow-up reminders until the lead converts',
      'One-click enquiry → admission',
      'Student documents and bulk import from Excel',
    ],
  },
  {
    title: 'Fees & Finance', color: '#059669', icon: '💰',
    items: [
      'Fee tables by class, board & branch',
      'Instalments with due-date tracking',
      'Printed receipts',
      'Expense recording by category',
    ],
  },
  {
    title: 'Staff & Payroll', color: '#0891b2', icon: '👥',
    items: [
      'Employee records and roles',
      'Biometric staff attendance',
      'Salary calculation from attendance',
      'Role-based access for every staff member',
    ],
  },
  {
    title: 'Academics', color: '#7c3aed', icon: '📚',
    items: [
      'Batches by class, board and branch',
      'Timetable with teacher–subject mapping',
      'Tests, results and question-level analysis',
      'Holiday calendar shared with parents',
    ],
  },
  {
    title: 'Behaviour Tracking', color: '#d97706', icon: '⭐',
    items: [
      'Custom behaviour questions per batch',
      '0–10 ratings for discipline, focus & more',
      'Free-text teacher notes per student',
      'Shared with parents in the app',
    ],
  },
  {
    title: 'Reports & Control', color: '#e11d48', icon: '📈',
    items: [
      'Dashboards for fees, attendance & admissions',
      'Multi-branch view for the owner',
      'Audit log of every change — who, what, when',
      'Data export whenever you need it',
    ],
  },
]

export default function Modules() {
  return (
    <div id="modules" style={{ background: v.bg }}>
      <Section>
        <div style={{ textAlign: 'center', marginBottom: 56 }}>
          <Badge>Everything In One Place</Badge>
          <H2>
            Every Module Your Institute Needs — <span style={{ color: v.blue }}>Already Built</span>
          </H2>
          <p style={{ fontSize: 17, color: v.textMid, maxWidth: 600, margin: '0 auto', lineHeight: 1.65 }}>
            From the first enquiry call to the final exam result. No extra software, no add-on fees for basics.
          </p>
        </div>
        <div className="modules-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 18 }}>
          {GROUPS.map((g) => (
            <div key={g.title} className="feature-card" style={{ background: v.surface, border: `1.5px solid ${v.border}`, borderRadius: 20, padding: 26, boxShadow: '0 4px 18px rgba(26,86,219,0.06)', position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 4, background: g.color }} />
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
                <div style={{ width: 44, height: 44, borderRadius: 13, background: `${g.color}14`, border: `1px solid ${g.color}26`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 21 }}>{g.icon}</div>
                <h3 style={{ fontFamily: 'Fraunces,serif', fontSize: 18, fontWeight: 800, color: v.textDark }}>{g.title}</h3>
              </div>
              <ul style={{ listStyle: 'none', display: 'grid', gap: 9 }}>
                {g.items.map((i) => (
                  <li key={i} style={{ display: 'flex', gap: 9, alignItems: 'flex-start', fontSize: 13.5, color: v.textMid, lineHeight: 1.55 }}>
                    <span style={{ color: g.color, fontWeight: 900, fontSize: 12, marginTop: 2 }}>✓</span>{i}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>
    </div>
  )
}
