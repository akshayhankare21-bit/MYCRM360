import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { INTERESTS, STUDENT_RANGES, leadWhatsApp, sendLead } from '../leads'
import { waLink } from '../theme'

const FIELDS = [
  { name: 'name', label: 'Your name', autoComplete: 'name', missing: 'Enter your name' },
  { name: 'mobile', label: 'Mobile number', type: 'tel', inputMode: 'tel', autoComplete: 'tel', placeholder: '98765 43210', missing: 'Enter your mobile number' },
  { name: 'instituteName', label: 'Institute name', autoComplete: 'organization', missing: 'Enter your institute name' },
  { name: 'city', label: 'City', autoComplete: 'address-level2', missing: 'Enter your city' },
]
const EMPTY = { name: '', mobile: '', instituteName: '', city: '', studentRange: '', companyUrl: '' }

const never = () => () => {}

function check(form) {
  const errors = {}
  for (const f of FIELDS) if (form[f.name].trim().length < 2) errors[f.name] = f.missing
  // Loose on purpose: the CRM knows every way an Indian mobile is written and has the final say.
  if (!errors.mobile && form.mobile.replace(/\D/g, '').length < 10) errors.mobile = 'Enter a valid 10-digit mobile number'
  if (!form.studentRange) errors.studentRange = 'Choose the number of students'
  return errors
}

export default function LeadForm({ interest = 'demo', id = 'lead' }) {
  const [form, setForm] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [state, setState] = useState('idle') // idle | sending | sent | failed
  // The page arrives as ready-made HTML. Until the script takes over, a submit would reload it and lose what was typed.
  const ready = useSyncExternalStore(never, () => true, () => false)
  const formRef = useRef(null)
  const doneRef = useRef(null)
  useEffect(() => {
    if (state === 'sent') doneRef.current?.focus()
  }, [state])

  const set = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
    if (errors[name]) setErrors((x) => ({ ...x, [name]: undefined }))
  }
  const show = (found) => {
    setErrors(found)
    formRef.current?.elements[Object.keys(found)[0]]?.focus()
  }

  const submit = async (e) => {
    e.preventDefault()
    if (state === 'sending') return
    const found = check(form)
    if (Object.keys(found).length) return show(found)
    setState('sending')
    try {
      const refused = await sendLead(form, interest)
      if (refused) {
        setState('idle')
        return show({ [refused.field ?? 'name']: refused.message })
      }
      setState('sent')
      // Browsers may block this because it isn't directly on the tap; the button in the message below does the same.
      window.open(leadWhatsApp(form, interest), '_blank', 'noopener')
    } catch {
      setState('failed')
    }
  }

  if (state === 'sent') {
    return (
      <div className="lead-form lead-done" ref={doneRef} tabIndex={-1} role="status">
        <h3>Thank you, {form.name.trim()}.</h3>
        <p>We have your request for {INTERESTS[interest].ask} and will contact you on {form.mobile}.</p>
        <p>Want a quicker reply? Send us the message on WhatsApp.</p>
        <a href={leadWhatsApp(form, interest)} target="_blank" rel="noopener noreferrer" className="btn btn-pink btn-block">Continue on WhatsApp</a>
      </div>
    )
  }

  const field = (name, label, control) => (
    <div className="field">
      <label htmlFor={`${id}-${name}`}>{label}</label>
      {control({ id: `${id}-${name}`, name, value: form[name], onChange: set, 'aria-invalid': !!errors[name], 'aria-describedby': errors[name] ? `${id}-${name}-error` : undefined })}
      {errors[name] && <small id={`${id}-${name}-error`} className="field-error">{errors[name]}</small>}
    </div>
  )

  return (
    <form className="lead-form" ref={formRef} onSubmit={submit} noValidate method="post" aria-label={INTERESTS[interest].title}>
      {FIELDS.map((f) => (
        <div key={f.name} style={{ display: 'contents' }}>
          {field(f.name, f.label, (p) => <input {...p} type={f.type ?? 'text'} inputMode={f.inputMode} autoComplete={f.autoComplete} placeholder={f.placeholder} maxLength={120} />)}
        </div>
      ))}
      {field('studentRange', 'Number of students', (p) => (
        <select {...p}>
          <option value="">Choose</option>
          {STUDENT_RANGES.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
        </select>
      ))}
      {/* Hidden from people; bots that fill in every box give themselves away. */}
      <div className="hp" aria-hidden="true">
        <label>Company URL<input name="companyUrl" value={form.companyUrl} onChange={set} tabIndex={-1} autoComplete="off" /></label>
      </div>
      <button type="submit" className="btn btn-pink btn-block" disabled={!ready || state === 'sending'}>
        {state === 'sending' ? <><span className="spinner" /> Sending…</> : INTERESTS[interest].button ?? 'Send my request'}
      </button>
      {state === 'failed' && (
        <p className="field-error lead-failed" role="alert">
          We couldn’t send the form. <a href={leadWhatsApp(form, interest)} target="_blank" rel="noopener noreferrer">Send your details on WhatsApp</a> or try again.
        </p>
      )}
      <p className="lead-note">No payment needed. We will call or WhatsApp you about your request. See our <a href="/privacy-policy.html">privacy policy</a>.</p>
      <noscript><p className="lead-note">This form needs JavaScript. Please <a href={waLink('I want to book a demo')}>message us on WhatsApp</a> instead.</p></noscript>
    </form>
  )
}
