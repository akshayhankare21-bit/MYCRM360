import { useState } from 'react'
import { v, waLink } from '../theme'
import { Badge, H2, GridBg } from './common'
import { useFadeIn } from '../useFadeIn'

// Exam profiles mirror the real paper generator in the CRM (backend/src/utils/aiPaper.ts).
const EXAMS = {
  'JEE Main': {
    color: '#60a5fa',
    pattern: 'Multi-concept MCQs + numerical-value questions',
    marking: '+4 / −1 marking',
    subjects: 'Physics · Chemistry · Mathematics',
    sample: 'A block of mass 2 kg slides on a rough incline of 30°. If μ = 0.2, the acceleration of the block is (g = 10 m/s²):',
    options: ['(A) 3.27 m/s²', '(B) 4.13 m/s²', '(C) 5.00 m/s²', '(D) 2.45 m/s²'],
  },
  NEET: {
    color: '#34d399',
    pattern: 'NCERT-based single-correct MCQs in real NTA formats',
    marking: '+4 / −1 marking',
    subjects: 'Physics · Chemistry · Biology',
    sample: 'Which of the following is NOT a function of the smooth endoplasmic reticulum?',
    options: ['(1) Lipid synthesis', '(2) Detoxification', '(3) Protein synthesis', '(4) Steroid synthesis'],
  },
  'MHT-CET': {
    color: '#fbbf24',
    pattern: 'Speed-test MCQs on the Maharashtra HSC syllabus',
    marking: 'No negative marking',
    subjects: 'PCM · PCB',
    sample: 'The order of the differential equation of all circles of radius r is:',
    options: ['(A) 1', '(B) 2', '(C) 3', '(D) 4'],
  },
  Board: {
    color: '#c4b5fd',
    pattern: 'Section-wise board blueprint with internal choices',
    marking: 'Board marking scheme',
    subjects: 'CBSE · ICSE · State Board · Classes 8–12',
    sample: 'Section C — Q.21 (3 marks): State Ohm\u2019s law. Draw a labelled circuit diagram to verify it.  OR  Derive the expression for resistors in parallel.',
    options: [],
  },
}

const CAPABILITIES = [
  { icon: '⚡', title: 'Full paper in minutes', desc: 'Pick class, subject, chapters, marks and difficulty. A complete paper with answer key is ready in minutes.' },
  { icon: '🎯', title: 'Exam-true patterns', desc: 'Separate profiles for JEE Main, NEET and MHT-CET — question style, length, marking and difficulty spread match the real exam.' },
  { icon: '🔍', title: 'Checked before you print', desc: 'A second AI pass re-solves each question and repairs or replaces anything wrong before the paper reaches you.' },
  { icon: '🔀', title: 'No answer-key patterns', desc: 'MCQ options are shuffled so the answer is never “always (A)”. Reused questions get fresh numbers so students can’t memorise them.' },
  { icon: '📐', title: 'Diagrams & formulas', desc: 'Physics figures, chemistry structures and maths notation are printed right in the paper.' },
  { icon: '📚', title: 'Board past papers', desc: 'A library of original CBSE board papers and marking schemes — also available to parents in the app.' },
]

const ANALYTICS = [
  'Online or offline tests — unit, weekly, mock and final',
  'Question-level marks entry with auto totals',
  'Chapter-wise and topic-wise strengths for every student',
  'Results sent to parents by SMS, WhatsApp and the parent app',
]

export default function TestPrep() {
  const [exam, setExam] = useState('JEE Main')
  const ref = useFadeIn()
  const e = EXAMS[exam]

  return (
    <div id="test-prep" style={{ background: 'linear-gradient(160deg,#0b1430 0%,#1a1446 55%,#0a1628 100%)', position: 'relative', overflow: 'hidden' }}>
      <GridBg size={52} opacity={0.06} color="139,92,246" />
      <div style={{ position: 'absolute', top: '-10%', right: '-8%', width: 560, height: 560, borderRadius: '50%', background: 'radial-gradient(circle,rgba(124,58,237,0.22) 0%,transparent 65%)', pointerEvents: 'none' }} />
      <section ref={ref} className="fade-up" style={{ maxWidth: 1140, margin: '0 auto', padding: '96px 24px', position: 'relative', zIndex: 1 }}>
        <div style={{ textAlign: 'center', marginBottom: 56 }}>
          <Badge dark>New · Test Preparation Tool</Badge>
          <H2 dark>
            JEE, NEET & MHT-CET Papers —{' '}
            <span style={{ background: 'linear-gradient(90deg,#c4b5fd,#60a5fa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Ready in Minutes</span>
          </H2>
          <p style={{ fontSize: 18, color: '#c7d2fe', maxWidth: 640, margin: '0 auto', lineHeight: 1.65 }}>
            An AI paper generator built for competitive-exam coaching. Create mock tests, chapter tests and board papers, then track every student’s marks question by question.
          </p>
        </div>

        <div className="testprep-two-col" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, alignItems: 'start', marginBottom: 56 }}>
          {/* Interactive paper preview */}
          <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(167,139,250,0.25)', borderRadius: 24, padding: 24, boxShadow: '0 24px 80px rgba(0,0,0,0.35)' }}>
            <div className="exam-tabs" style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 6, background: 'rgba(255,255,255,0.05)', borderRadius: 12, padding: 4, marginBottom: 20 }}>
              {Object.keys(EXAMS).map((k) => (
                <button key={k} className="exam-tab" onClick={() => setExam(k)} style={{ background: exam === k ? EXAMS[k].color : 'transparent', color: exam === k ? '#0a1628' : 'rgba(199,210,254,0.75)' }}>
                  {k}
                </button>
              ))}
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 16 }}>
              {[e.subjects, e.marking].map((t) => (
                <span key={t} style={{ fontSize: 11, fontWeight: 700, color: e.color, background: `${e.color}1a`, border: `1px solid ${e.color}40`, borderRadius: 99, padding: '4px 10px' }}>{t}</span>
              ))}
            </div>
            <div style={{ background: '#fff', borderRadius: 16, padding: '20px 22px', color: v.textDark }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: `1px dashed ${v.border}`, paddingBottom: 10, marginBottom: 14 }}>
                <span style={{ fontSize: 12, fontWeight: 800, letterSpacing: '0.05em', color: v.textDim }}>{exam.toUpperCase()} · PRACTICE PAPER</span>
                <span style={{ fontSize: 12, fontWeight: 700, color: v.textDim }}>Q.1</span>
              </div>
              <p style={{ fontSize: 14, lineHeight: 1.65, fontWeight: 600, marginBottom: 12 }}>{e.sample}</p>
              {e.options.length > 0 && (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                  {e.options.map((o) => (
                    <div key={o} style={{ fontSize: 13, color: v.textMid, background: v.bg, border: `1px solid ${v.border}`, borderRadius: 8, padding: '7px 10px' }}>{o}</div>
                  ))}
                </div>
              )}
              <div style={{ marginTop: 14, fontSize: 12, color: v.textDim, fontWeight: 600 }}>📌 {e.pattern}</div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 16, fontSize: 12.5, color: '#a5b4fc', fontWeight: 600 }}>
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#34d399', display: 'block', animation: 'pulse-dot 2s ease infinite' }} />
              Answer key, chapter tags and difficulty generated with every paper
            </div>
          </div>

          {/* Capabilities */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }} className="exam-grid">
            {CAPABILITIES.map((c) => (
              <div key={c.title} className="dark-card" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(167,139,250,0.18)', borderRadius: 18, padding: '20px 18px' }}>
                <div style={{ fontSize: 24, marginBottom: 10 }}>{c.icon}</div>
                <div style={{ fontFamily: 'Fraunces,serif', fontSize: 16, fontWeight: 800, color: '#eef2ff', marginBottom: 6 }}>{c.title}</div>
                <p style={{ fontSize: 13, color: '#a5b4fc', lineHeight: 1.6 }}>{c.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Results & analytics strip */}
        <div style={{ background: 'rgba(124,58,237,0.12)', border: '1.5px solid rgba(167,139,250,0.3)', borderRadius: 22, padding: '28px 32px', display: 'flex', gap: 32, alignItems: 'center', flexWrap: 'wrap', justifyContent: 'space-between' }}>
          <div style={{ minWidth: 240, flex: '1 1 260px' }}>
            <div style={{ fontSize: 12, fontWeight: 800, color: '#c4b5fd', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 8 }}>After the test</div>
            <div style={{ fontFamily: 'Fraunces,serif', fontSize: 24, fontWeight: 900, color: '#f5f3ff', lineHeight: 1.2 }}>Know exactly which chapter each student is weak in.</div>
          </div>
          <ul style={{ listStyle: 'none', display: 'grid', gap: 10, flex: '1 1 320px' }}>
            {ANALYTICS.map((a) => (
              <li key={a} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', fontSize: 14, color: '#ddd6fe', fontWeight: 500 }}>
                <span style={{ color: '#34d399', fontWeight: 900 }}>✓</span>{a}
              </li>
            ))}
          </ul>
          <a href={waLink('I want a demo of the JEE/NEET/CET test paper generator')} target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ background: '#7c3aed', boxShadow: '0 6px 24px rgba(124,58,237,0.45)' }}>
            📝 See a Live Paper Demo
          </a>
        </div>
        <p style={{ textAlign: 'center', fontSize: 12.5, color: 'rgba(199,210,254,0.5)', marginTop: 18 }}>AI papers use prepaid AI credits — one credit per paper. Ask us about credit packs.</p>
      </section>
    </div>
  )
}
