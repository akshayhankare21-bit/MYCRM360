import { useState } from 'react'
import Icon from './Icon'
import { useReveal } from '../reveal'

const DAY = [
  ['8:00 am', 'Students punch in', 'Face ID or fingerprint marks attendance. Parents of absent students get an SMS or WhatsApp within minutes.'],
  ['11:00 am', 'A teacher makes a NEET paper', 'She picks chapters and marks. A checked paper with answer key is ready before the next lecture.'],
  ['4:00 pm', 'Fee reminders go out', 'Parents with dues get a polite reminder automatically. Nobody on your staff has to make awkward calls.'],
  ['9:00 pm', 'Parents check the app', 'Attendance, today’s test marks and teacher remarks — already on their phone, so they don’t call you.'],
]

const TABS = [
  {
    id: 'attendance', icon: 'finger', name: 'Attendance', sub: 'Biometric, for students and staff',
    title: 'Attendance nobody can fake.',
    points: ['Face ID and fingerprint devices for students and staff', 'In and out times recorded automatically', 'Absent alerts to parents by SMS or WhatsApp', 'Holidays and Sundays never counted as absences'],
    mock: () => (
      <div className="mock">
        <div className="feed">
          {[['08:02', 'Aarav Mehta', 'In', 'ok'], ['08:04', 'Prof. Joshi (staff)', 'In', 'info'], ['08:30', 'Rohan Kulkarni', 'Absent', 'bad'], ['12:41', 'Aarav Mehta', 'Out', 'warn'], ['12:45', 'Sneha Patil', 'Out', 'warn']].map(([t, n, s, c]) => (
            <div key={t + n}><time>{t}</time><span>{n}</span><span className={`tag ${c}`}>{s}</span></div>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: 'fees', icon: 'rupee', name: 'Fees', sub: 'Instalments, reminders, receipts',
    title: 'Collect on time, without chasing.',
    points: ['Fee structures by class, board and branch', 'Instalment plans with due dates', 'Automatic reminders before and after due dates', 'Printed receipts and branch-wise collection reports'],
    mock: () => (
      <div className="mock">
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 8 }}><b>December target</b><span>87%</span></div>
        <div className="meter" style={{ marginBottom: 18 }}><div style={{ width: '87%' }} /></div>
        <div className="feed">
          {[['Instl. 2', 'Kavya Deshmukh', 'Paid', 'ok'], ['Instl. 3', 'Om Jadhav', 'Due in 3 days', 'warn'], ['Instl. 2', 'Riya Shah', 'Overdue', 'bad'], ['Instl. 1', 'Arjun Nair', 'Paid', 'ok']].map(([t, n, s, c]) => (
            <div key={n}><time>{t}</time><span>{n}</span><span className={`tag ${c}`}>{s}</span></div>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: 'messages', icon: 'chat', name: 'Messages', sub: 'SMS and WhatsApp to parents',
    title: 'Parents informed, without extra effort.',
    points: ['Absent alerts, fee reminders and test scores', 'Approved WhatsApp templates', 'Parent consent tracked for WhatsApp', 'Full message log with delivery status'],
    mock: () => (
      <div className="mock" style={{ background: '#ece5dd' }}>
        <div className="bubble">Dear Parent, Rohan was absent today (19 Dec). Please contact the office if this is unexpected.<small>8:31 am</small></div>
        <div className="bubble">Physics weekly test: Rohan scored 27/30. Class average 21.<small>6:10 pm</small></div>
        <div className="bubble wa">Thank you, noted 🙏<small>6:14 pm ✓✓</small></div>
      </div>
    ),
  },
  {
    id: 'admissions', icon: 'funnel', name: 'Admissions', sub: 'Enquiry to enrolled student',
    title: 'No enquiry slips through.',
    points: ['Capture every enquiry with its source', 'Follow-up reminders until it converts', 'One click from enquiry to admission', 'Documents stored; bulk import from Excel'],
    mock: () => (
      <div className="mock">
        <div className="pipe">
          {[['Enquiry', 24, [['Ishaan R.', 'Walk-in · JEE'], ['Meera K.', 'Website · NEET']]], ['Follow-up', 11, [['Tanvi S.', 'Call back Mon'], ['Yash P.', 'Demo lecture']]], ['Admitted', 9, [['Neha G.', 'Class 11 PCB'], ['Dev M.', 'Class 12 PCM']]]].map(([h, n, cards]) => (
            <div key={h} className="pipe-col">
              <h6>{h}<b>{n}</b></h6>
              {cards.map(([a, b]) => <div key={a} className="pipe-card">{a}<small>{b}</small></div>)}
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: 'staff', icon: 'users', name: 'Staff & payroll', sub: 'Salaries from attendance',
    title: 'Salaries calculated, not guessed.',
    points: ['Employee records and roles', 'Biometric staff attendance', 'Salary calculated from attendance', 'Role-based access — staff see only what they should'],
    mock: () => (
      <div className="mock">
        <div className="feed">
          {[['26/26', 'Prof. Joshi · Physics', '₹48,000', 'ok'], ['24/26', 'Ms. Kale · Chemistry', '₹41,500', 'ok'], ['22/26', 'Mr. Pawar · Admin', '₹16,900', 'warn'], ['25/26', 'Dr. Iyer · Biology', '₹45,200', 'ok']].map(([t, n, s, c]) => (
            <div key={n}><time>{t}</time><span>{n}</span><span className={`tag ${c}`}>{s}</span></div>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: 'reports', icon: 'chart', name: 'Reports', sub: 'Every branch, every number',
    title: 'Know your real numbers.',
    points: ['Dashboards for fees, attendance and admissions', 'Compare branches side by side', 'Audit log of every change — who, what, when', 'Export data whenever you need it'],
    mock: () => (
      <div className="mock">
        <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 12 }}>Fee collection by branch</div>
        <div className="rows">
          {[['Wakad', 92], ['Punawale', 84], ['Ravet', 71], ['Hinjewadi', 63]].map(([b, p]) => (
            <div key={b} className="row"><span>{b}</span><div className="track"><div style={{ width: `${p}%` }} /></div><b>{p}%</b></div>
          ))}
        </div>
      </div>
    ),
  },
]

/** The picture from one tab of the tour, for use on that feature's own page. */
export function TabMock({ id }) {
  const Mock = TABS.find((t) => t.id === id).mock
  return <Mock />
}

export function Day() {
  const ref = useReveal()
  return (
    <section className="band" id="product">
      <div className="wrap reveal" ref={ref}>
        <div className="head">
          <p className="eyebrow">A day with MYCRM360.in</p>
          <h2 className="h-lg">Your institute runs itself. You just watch the numbers.</h2>
        </div>
        <div className="day">
          {DAY.map(([t, h, p]) => (
            <div key={t} className="day-step"><time>{t}</time><h3 className="h-md">{h}</h3><p>{p}</p></div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Tour() {
  const [tab, setTab] = useState('attendance')
  const ref = useReveal()
  return (
    <section className="band band-mist">
      <div className="wrap reveal" ref={ref}>
        <div className="head">
          <p className="eyebrow">Everything in one system</p>
          <h2 className="h-lg">Replace the registers, Excel sheets and WhatsApp groups.</h2>
        </div>
        <div className="tour">
          <div className="tour-tabs" role="tablist" aria-label="Product areas">
            {TABS.map((x) => (
              <button key={x.id} role="tab" aria-selected={tab === x.id} id={`tab-${x.id}`} className={`tour-tab ${tab === x.id ? 'on' : ''}`} onClick={() => setTab(x.id)}>
                <span className="ico"><Icon name={x.icon} /></span>
                <span><b>{x.name}</b><small>{x.sub}</small></span>
              </button>
            ))}
          </div>
          {/* Every panel is in the page, so search engines can read them all. */}
          {TABS.map((t) => (
            <div key={t.id} className="tour-stage" role="tabpanel" aria-labelledby={`tab-${t.id}`} hidden={tab !== t.id}>
              <div className="tour-stage-grid">
                <div>
                  <h3>{t.title}</h3>
                  <ul className="ticks">
                    {t.points.map((p) => <li key={p}><Icon name="check" size={18} stroke={2.4} />{p}</li>)}
                  </ul>
                </div>
                <t.mock />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
