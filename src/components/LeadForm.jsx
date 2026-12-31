import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { INTERESTS, sendLead } from '../leads'
import { waLink } from '../theme'
import { EN } from '../content/formText'

const FIELDS = [
  { name: 'name', autoComplete: 'name' },
  { name: 'mobile', type: 'tel', inputMode: 'tel', autoComplete: 'tel', placeholder: '98765 43210' },
  { name: 'instituteName', autoComplete: 'organization' },
  { name: 'city', autoComplete: 'address-level2' },
]
const EMPTY = { name: '', mobile: '', instituteName: '', city: '', studentRange: '', companyUrl: '' }

const never = () => () => {}

function check(form, text) {
  const errors = {}
  for (const f of FIELDS) if (form[f.name].trim().length < 2) errors[f.name] = text[f.name][1]
  // Loose on purpose: the CRM knows every way an Indian mobile is written and has the final say.
  if (!errors.mobile && form.mobile.replace(/\D/g, '').length < 10) errors.mobile = text.badMobile
  if (!form.studentRange) errors.studentRange = text.studentRange[1]
  return errors
}

export default function LeadForm({ interest = 'demo', id = 'lead', text = EN }) {
  const whatsApp = (form) => waLink(text.message(form, interest))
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
    const found = check(form, text)
    if (Object.keys(found).length) return show(found)
    setState('sending')
    try {
      const refused = await sendLead(form, interest)
      if (refused) {
        setState('idle')
        const field = refused.field ?? 'name'
        // The CRM answers in English. Its usual objection is the mobile number.
        return show({ [field]: text === EN ? refused.message : field === 'mobile' ? text.badMobile : text[field][1] })
      }
      setState('sent')
      // Browsers may block this because it isn't directly on the tap; the button in the message below does the same.
      window.open(whatsApp(form), '_blank', 'noopener')
    } catch {
      setState('failed')
    }
  }

  if (state === 'sent') {
    return (
      <div className="lead-form lead-done" ref={doneRef} tabIndex={-1} role="status">
        <h3>{text.thanks(form.name.trim())}</h3>
        <p>{text.received(interest, form.mobile)}</p>
        <p>{text.quicker}</p>
        <a href={whatsApp(form)} target="_blank" rel="noopener noreferrer" className="btn btn-pink btn-block">{text.whatsapp}</a>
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
          {field(f.name, text[f.name][0], (p) => <input {...p} type={f.type ?? 'text'} inputMode={f.inputMode} autoComplete={f.autoComplete} placeholder={f.placeholder} maxLength={120} />)}
        </div>
      ))}
      {field('studentRange', text.studentRange[0], (p) => (
        <select {...p}>
          <option value="">{text.choose}</option>
          {Object.entries(text.ranges).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
        </select>
      ))}
      {/* Hidden from people; bots that fill in every box give themselves away. */}
      <div className="hp" aria-hidden="true">
        <label>Company URL<input name="companyUrl" value={form.companyUrl} onChange={set} tabIndex={-1} autoComplete="off" /></label>
      </div>
      <button type="submit" className="btn btn-pink btn-block" disabled={!ready || state === 'sending'}>
        {state === 'sending' ? <><span className="spinner" /> {text.sending}</> : text.submit(interest)}
      </button>
      {state === 'failed' && (
        <p className="field-error lead-failed" role="alert">
          {text.failed[0]}<a href={whatsApp(form)} target="_blank" rel="noopener noreferrer">{text.failed[1]}</a>{text.failed[2]}
        </p>
      )}
      <p className="lead-note">{text.note[0]}<a href="/privacy-policy.html">{text.note[1]}</a>{text.note[2]}</p>
      <noscript><p className="lead-note">This form needs JavaScript. Please <a href={waLink('I want to book a demo')}>message us on WhatsApp</a> instead.</p></noscript>
    </form>
  )
}
