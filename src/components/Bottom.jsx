import { useEffect } from 'react'
import { DEMO_LINK, TRIAL_LINK, LOGIN_LINK, waLink } from '../theme'
import { FEATURES } from '../content/features'
import LeadForm from './LeadForm'
import Icon from './Icon'
import { Logo } from './Top'
import { useReveal } from '../reveal'

const CMP = [
  ['Fees', 'Follow-up from memory and random calls', 'Late and upcoming instalments in one list'],
  ['Attendance', 'Registers that can be manipulated', 'Biometric, with an SMS to parents on arrival'],
  ['Salaries', 'Calculated by hand every month', 'Worked out from staff attendance'],
  ['Test papers', 'Typed and photocopied late at night', 'Generated and checked in minutes'],
  ['Parents', 'Calling the office for basic updates', 'Checking everything in your app'],
  ['Your numbers', 'Scattered across Excel and WhatsApp', 'One dashboard, every branch'],
]

export function Outcomes() {
  const ref = useReveal()
  return (
    <section className="band" id="results">
      <div className="wrap reveal out-grid" ref={ref}>
        <div>
          <p className="eyebrow">What changes</p>
          <h2 className="h-lg" style={{ marginBottom: 32 }}>Before and after MYCRM360.in</h2>
          <div className="compare">
            {CMP.map(([k, b, a]) => (
              <div key={k} className="cmp"><b>{k}</b><div><span className="before">{b}</span><span className="after">{a}</span></div></div>
            ))}
          </div>
        </div>
        <div className="quote">
          <p>The difference between running a coaching class and running a proper institution.</p>
          <ul>
            {['Control instead of chaos', 'Clarity instead of guesswork', 'Growth instead of lost revenue'].map((x) => <li key={x}><Icon name="check" size={18} stroke={2.4} />{x}</li>)}
          </ul>
          <a href={DEMO_LINK} className="btn btn-pink">Book a free demo</a>
        </div>
      </div>
    </section>
  )
}

export function About() {
  const ref = useReveal()
  return (
    <section className="band band-mist" id="about">
      <div className="wrap reveal about" ref={ref}>
        <div>
          <p className="eyebrow">About us</p>
          <h2 className="h-lg">Built by someone who actually runs a coaching institute.</h2>
          <p className="lead" style={{ marginTop: 18 }}>This isn’t generic software built by outsiders. Every feature exists because someone in the classroom felt the pain of not having it — from admissions to fee collection to staff management.</p>
          <div className="hero-ctas" style={{ marginTop: 32 }}>
            <a href={DEMO_LINK} className="btn btn-ink">Book a free demo</a>
            <a href={TRIAL_LINK} className="btn btn-ghost">Start free trial</a>
          </div>
        </div>
        <div className="about-points">
          {[
            ['map', 'Made for India', 'Designed around Indian coaching institutes.'],
            ['chat', 'Bilingual support', 'English and regional language help.'],
            ['zap', 'No tech team needed', 'Simple enough for any front-desk staff.'],
            ['users', 'Real onboarding', 'We set it up with you, not a help article.'],
          ].map(([i, b, s]) => <div key={b}><Icon name={i} size={24} /><b>{b}</b><span>{s}</span></div>)}
        </div>
      </div>
    </section>
  )
}

const FAQS = [
  ['Is there a free trial?', 'Yes. Every new institute gets a 7-day free trial with no payment method required. Nothing is charged automatically when the trial ends.'],
  ['Which biometric devices work with it?', 'We supply and set up Face ID and fingerprint devices that connect directly to MYCRM360.in. Ask us before buying a device elsewhere so we can confirm it’s compatible.'],
  ['How does the test paper generator work?', 'Choose the exam (JEE Main, NEET, MHT-CET or a board), class, subject, chapters, marks and difficulty. The paper is generated with an answer key, checked by a second AI pass, and ready to print. Each paper uses one prepaid AI credit.'],
  ['Can students write tests online?', 'Yes. Students write JEE, NEET, MHT-CET or class tests inside your institute’s app, with the same login as their parents. Marking is automatic, and each student gets a report.'],
  ['How do parents get the app?', 'We build an Android app with your institute’s name and logo and give you a download link to share with parents. Updates to your details in the CRM show up in the app automatically. Ask us about adding it to your plan.'],
  ['Can I manage more than one branch?', 'Yes. Multi-branch management is included in the Enterprise plan: all branches in one login, with branch-wise reports.'],
  ['Is our data safe?', 'Data is encrypted in transit, access is role-based, every change is logged, and backups run regularly. Card and UPI details are handled by Razorpay and never stored by us.'],
  ['Can I cancel anytime?', 'Yes. Cancellation takes effect at the end of your current billing cycle. See our refund and cancellation policy for details.'],
]

export function Faq() {
  const ref = useReveal()
  return (
    <section className="band" id="faq">
      <div className="wrap reveal" ref={ref}>
        <div className="head center">
          <p className="eyebrow">FAQ</p>
          <h2 className="h-lg">Questions institute owners ask us.</h2>
        </div>
        <div className="faq">
          {FAQS.map(([q, a]) => (
            <details key={q}><summary>{q}</summary><p>{a}</p></details>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Final({ interest = 'demo', title = 'Stop managing with memory and WhatsApp.', lead = 'Join 500+ institutes that already made the switch.', formText }) {
  return (
    <section className="final" id="book">
      <div className="wrap">
        <div className="final-grid">
          <div>
            <h2 className="h-xl">{title}</h2>
            <p className="lead">{lead}</p>
          </div>
          <LeadForm interest={interest} id="final" text={formText} />
        </div>
      </div>
    </section>
  )
}

const COLS = [
  ['Product', [['Features', '/#product'], ['Pricing', '/#pricing'], ['FAQ', '/#faq'], ['Start free trial', TRIAL_LINK]]],
  ['Explore', [...FEATURES.map((f) => [f.navLabel, f.path]), ['मराठी', '/mr/coaching-classes-software/']]],
  ['Support', [['Book a demo', DEMO_LINK], ['WhatsApp support', 'https://wa.me/917218181914'], ['Onboarding help', waLink('I need onboarding help')], ['support@mycrm360.in', 'mailto:support@mycrm360.in']]],
  ['Legal', [['Privacy policy', '/privacy-policy.html'], ['Terms & conditions', '/terms-and-conditions.html'], ['Refund policy', '/refund-cancellation-policy.html']]],
]

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <Logo />
            <p>The complete management system for coaching institutes. Built by educators, for educators.</p>
            <p style={{ marginTop: 10 }}>+91 72 1818 1914</p>
          </div>
          {COLS.map(([h, links]) => (
            <div key={h}>
              <h6>{h}</h6>
              {links.map(([l, href]) => <a key={l} href={href} lang={l === 'मराठी' ? 'mr' : undefined} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">{l}</a>)}
            </div>
          ))}
        </div>
        <div className="foot-base">
          <span>© {new Date().getFullYear()} MYCRM360.in. Made in India.</span>
          <a href={LOGIN_LINK}>Institute log in →</a>
        </div>
      </div>
    </footer>
  )
}

export function Toast({ toast, onClose }) {
  useEffect(() => {
    if (!toast) return
    const t = setTimeout(onClose, 6000)
    return () => clearTimeout(t)
  }, [toast, onClose])
  if (!toast) return null
  const ok = toast.type === 'success'
  return (
    <div className={`toast ${ok ? '' : 'bad'}`} role="status">
      <b>{ok ? 'Payment successful' : 'Payment failed'}</b>
      <button onClick={onClose} aria-label="Close">×</button>
      <p>{toast.message}</p>
      {ok && toast.paymentId && <small>Payment ID: {toast.paymentId}</small>}
    </div>
  )
}
