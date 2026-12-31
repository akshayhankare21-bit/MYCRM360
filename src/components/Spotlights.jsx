import { useState } from 'react'
import { startLink } from '../theme'
import Icon from './Icon'
import { useReveal } from '../reveal'

// Exam profiles mirror the CRM's paper generator (backend/src/utils/aiPaper.ts).
const EXAMS = {
  'JEE Main': {
    meta: ['Physics · Chemistry · Maths', '+4 / −1 marking'],
    q: 'A block of mass 2 kg slides down a rough incline of 30°. If μ = 0.2, the acceleration of the block is (g = 10 m/s²):',
    opts: ['(A) 3.27 m/s²', '(B) 4.13 m/s²', '(C) 5.00 m/s²', '(D) 2.45 m/s²'],
    tags: ['Laws of motion', 'Medium', 'Numerical + MCQ'],
  },
  NEET: {
    meta: ['Physics · Chemistry · Biology', '+4 / −1 marking'],
    q: 'Which of the following is NOT a function of the smooth endoplasmic reticulum?',
    opts: ['(1) Lipid synthesis', '(2) Detoxification', '(3) Protein synthesis', '(4) Steroid synthesis'],
    tags: ['Cell: the unit of life', 'Easy', 'NCERT-based'],
  },
  'MHT-CET': {
    meta: ['PCM · PCB · HSC syllabus', 'No negative marking'],
    q: 'The order of the differential equation of all circles of radius r is:',
    opts: ['(A) 1', '(B) 2', '(C) 3', '(D) 4'],
    tags: ['Differential equations', 'Speed question', '~1.8 min'],
  },
  Board: {
    meta: ['CBSE · ICSE · State Board', 'Classes 8–12'],
    q: 'Section C, Q.21 (3 marks): State Ohm’s law. Draw a labelled circuit diagram to verify it.   OR   Derive the expression for the equivalent resistance of resistors in parallel.',
    opts: [],
    tags: ['Electricity', 'Board blueprint', 'Internal choice'],
  },
}

const TP_POINTS = [
  ['zap', 'A full paper in minutes', 'Pick class, subject, chapters, marks and difficulty. Get the paper with answer key and chapter tags.'],
  ['search', 'Checked before you print', 'A second AI pass re-solves every question and repairs or replaces anything that’s wrong.'],
  ['shuffle', 'No patterns to game', 'Answer options are shuffled, and reused questions get new numbers so students can’t memorise them.'],
  ['ruler', 'Diagrams and formulas', 'Physics figures, chemistry structures and maths notation print properly.'],
  ['chart', 'Question-level results', 'Enter marks per question. See each student’s weak chapters and topics.'],
  ['book', 'Board past papers', 'A library of original CBSE board papers and marking schemes that your teachers open in the CRM.'],
]

export function PaperDemo() {
  const [exam, setExam] = useState('JEE Main')
  return (
    <div className="paper">
      <div className="paper-tabs" role="tablist" aria-label="Exam type">
        {Object.keys(EXAMS).map((k) => (
          <button key={k} role="tab" aria-selected={exam === k} className={exam === k ? 'on' : ''} onClick={() => setExam(k)}>{k}</button>
        ))}
      </div>
      {Object.entries(EXAMS).map(([k, e]) => (
        <div key={k} className="paper-body" role="tabpanel" aria-label={k} hidden={exam !== k}>
          <div className="paper-meta"><b>{k} · Practice paper · Q.1</b><span>{e.meta.join(' · ')}</span></div>
          <p className="paper-q">{e.q}</p>
          {e.opts.length > 0 && <div className="opts">{e.opts.map((o) => <div key={o}>{o}</div>)}</div>}
          <div className="paper-foot">{e.tags.map((t) => <span key={t} className="tag info">{t}</span>)}</div>
        </div>
      ))}
    </div>
  )
}

export function TestPrep() {
  const ref = useReveal()
  return (
    <section className="band band-sea" id="test-prep">
      <div className="wrap reveal" ref={ref}>
        <div className="tp-grid">
          <div>
            <p className="eyebrow">New · Test preparation</p>
            <h2 className="h-lg">JEE, NEET and MHT-CET papers, ready before the next lecture.</h2>
            <p className="lead" style={{ marginTop: 18 }}>An AI paper generator built for competitive-exam coaching. Each exam has its own profile, so the questions read like the real paper — not a generic quiz.</p>
            <div className="tp-points">
              {TP_POINTS.map(([i, h, p]) => (
                <div key={h}><h4><Icon name={i} />{h}</h4><p>{p}</p></div>
              ))}
            </div>
          </div>
          <div>
            <PaperDemo />
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 24, alignItems: 'center' }}>
              <a href={startLink('test-papers')} className="btn btn-pink">See a live paper demo</a>
              <span style={{ fontSize: 14, color: '#9fb6cf' }}>Uses prepaid AI credits — one per paper.</span>
            </div>
          </div>
        </div>
        <div className="exam-strip">
          {[['JEE Main', 'Multi-concept MCQs + numericals'], ['NEET-UG', 'NCERT-based, real NTA formats'], ['MHT-CET', 'Speed test, HSC syllabus'], ['Boards', 'Section-wise blueprints']].map(([b, s]) => (
            <div key={b}><b>{b}</b><span>{s}</span></div>
          ))}
        </div>
      </div>
    </section>
  )
}

const OT_POINTS = [
  ['doc', 'Real exam patterns', 'JEE Main, NEET and MHT-CET sections, marks and timing, or your own class test.'],
  ['layers', 'Questions ready to use', 'Fill a test from the question bank or copy questions from your earlier tests.'],
  ['shield', 'Watched while they write', 'The front camera and app checks flag anything unusual. Your staff decide.'],
  ['chart', 'A report for each student', 'Weak chapters, time on each question, class percentile and solutions.'],
]

/** The test screen of the app (parent-app/src/screens/OnlineTest.tsx in the CRM repo). */
export function ExamMock() {
  return (
    <div className="phone" role="img" aria-label="Online test in the app: time left, subjects, a physics question with four options, and buttons to review later or see all questions">
      <div className="phone-scr">
        <div className="exam-top">
          <div><b>1:42:08</b><span>Submit</span></div>
          <p><i className="on">Physics</i><i>Chemistry</i><i>Mathematics</i></p>
        </div>
        <div className="phone-body exam-q">
          <div className="exam-no"><b>Question 12</b><small>+4 marks, −1 if wrong</small></div>
          <p>A car starts from rest and accelerates at 2 m/s². How far does it travel in 5 s?</p>
          {[['A', '10 m'], ['B', '20 m'], ['C', '25 m'], ['D', '50 m']].map(([l, t]) => (
            <div key={l} className={`ph-card exam-opt ${l === 'C' ? 'on' : ''}`}><i>{l}</i>{t}</div>
          ))}
          <div className="exam-tools"><span>Review later</span><span>Clear</span><span>All questions</span></div>
        </div>
      </div>
    </div>
  )
}

export function OnlineTests() {
  const ref = useReveal()
  return (
    <section className="band band-mist" id="online-tests">
      <div className="wrap reveal pa-grid ot-grid" ref={ref}>
        <div>
          <p className="eyebrow">New · Online tests</p>
          <h2 className="h-lg">Mock tests on the phone, marked for you.</h2>
          <p className="lead" style={{ marginTop: 18 }}>Students write the test inside your institute’s own app. Your teachers get the results without checking a single paper.</p>
          <div className="pa-list">
            {OT_POINTS.map(([i, h, p]) => <div key={h}><h4><Icon name={i} />{h}</h4><p>{p}</p></div>)}
          </div>
          <div className="spot-ctas">
            <a href={startLink('online-tests')} className="btn btn-pink">See online tests live</a>
            <a href="/online-test-platform-for-coaching-classes/" className="btn btn-ghost">How it works</a>
          </div>
        </div>
        <div className="pa-phone"><ExamMock /></div>
      </div>
    </section>
  )
}

const PA = [
  ['calendar', 'Daily attendance', 'Present/absent calendar with in and out times.'],
  ['chart', 'Test marks', 'Every score as soon as it’s entered.'],
  ['star', 'Teacher remarks', 'Behaviour ratings and notes, not just marks.'],
  ['rupee', 'Fees', 'Paid, pending and upcoming instalments.'],
  ['chat', 'Queries', 'Parents ask in the app; staff reply from the CRM.'],
  ['bell', 'Push alerts', 'New marks, replies, missed attendance, holidays.'],
]

export function PhoneMock() {
  return (
    <div className="phone" role="img" aria-label="Parent app home screen with attendance, marks, fees and a holiday notice">
      <div className="phone-scr">
        <div className="phone-top">
          <div className="phone-brand"><i>S</i>Sunrise Classes</div>
          <small>Good evening</small>
          <b>Aarav · Class 11 JEE</b>
        </div>
        <div className="phone-body">
          <div className="ph-card" style={{ background: '#fff4e0', color: '#93590b', fontWeight: 700 }}>Holiday on Monday — Republic Day</div>
          <div className="ph-two">
            <div className="ph-card"><small>Attendance</small><b style={{ color: '#087443' }}>94%</b></div>
            <div className="ph-card"><small>Last test</small><b>212/300</b></div>
            <div className="ph-card"><small>Fees due</small><b style={{ color: '#b42318' }}>₹4,500</b></div>
            <div className="ph-card"><small>Behaviour</small><b>8.6/10</b></div>
          </div>
          <div className="ph-card">
            <small>This week</small>
            <div className="week">
              {['M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => <span key={i}>{d}<i className={i === 3 ? 'a' : ''}>{i === 3 ? 'A' : 'P'}</i></span>)}
            </div>
          </div>
          <div className="ph-card">New marks: Physics weekly test — 27/30</div>
        </div>
      </div>
    </div>
  )
}

export function ParentApp() {
  const ref = useReveal()
  return (
    <section className="band" id="parent-app">
      <div className="wrap reveal pa-grid" ref={ref}>
        <div className="pa-phone">
          <PhoneMock />
        </div>
        <div>
          <p className="eyebrow">New · Parent app</p>
          <h2 className="h-lg">Your institute’s own app, in every parent’s pocket.</h2>
          <p className="lead" style={{ marginTop: 18 }}>Parents stop calling the office because everything they want to know is already on their phone. And it carries your name, so it builds your brand.</p>
          <div className="pa-list">
            {PA.map(([i, h, p]) => <div key={h}><h4><Icon name={i} />{h}</h4><p>{p}</p></div>)}
          </div>
          <div className="brandbox">
            <h4>White-label, fully branded</h4>
            <ul className="ticks">
              {['Your name and logo on the Android home screen', 'Your colours, tagline and contact details inside', 'Edit details in the CRM — installed apps update', 'No password: parents sign in with their mobile number'].map((p) => <li key={p}><Icon name="check" size={18} stroke={2.4} />{p}</li>)}
            </ul>
          </div>
          <div className="spot-ctas">
            <a href={startLink('parent-app')} className="btn btn-pink">Get your branded parent app</a>
            <a href="/parent-app-for-coaching-classes/" className="btn btn-ghost">See everything in the app</a>
          </div>
        </div>
      </div>
    </section>
  )
}

const MODS = [
  ['funnel', 'Admissions & enquiries', ['Enquiry source tracking', 'Follow-up reminders', 'Enquiry → admission in one click', 'Documents and Excel import'], '/enquiry-admission-software-for-coaching-classes/'],
  ['rupee', 'Fees & finance', ['Fee tables by class, board, branch', 'Instalments and due dates', 'Printed receipts', 'Expense tracking'], '/coaching-fee-management-software/'],
  ['users', 'Staff & payroll', ['Employee records and roles', 'Biometric staff attendance', 'Salary from attendance', 'Owner and branch logins'], '/staff-attendance-salary-software-for-coaching-classes/'],
  ['layers', 'Academics', ['Batches by class, board, branch', 'Timetable and teacher mapping', 'Tests with question-level results', 'Holiday calendar']],
  ['star', 'Behaviour tracking', ['Custom questions per batch', '0–10 ratings: discipline, focus…', 'Teacher notes per student', 'Visible to parents']],
  ['map', 'Multi-branch & control', ['All branches in one login', 'Branch-wise reports', 'Audit log of every change', 'Data export']],
]

export function Modules() {
  const ref = useReveal()
  return (
    <section className="band band-mist" id="modules">
      <div className="wrap reveal" ref={ref}>
        <div className="head center">
          <p className="eyebrow">All modules included</p>
          <h2 className="h-lg">From the first enquiry call to the final result.</h2>
          <p className="lead">No extra software. No add-on fees for the basics.</p>
        </div>
        <div className="mods">
          {MODS.map(([i, h, items, page]) => (
            <div key={h} className="mod">
              <div className="ico"><Icon name={i} size={22} /></div>
              <h3>{page ? <a href={page}>{h}</a> : h}</h3>
              <ul>{items.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
