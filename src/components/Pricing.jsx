import { useCallback, useState } from 'react'
import Icon from './Icon'
import { PLANS } from '../content/plans'
import { useReveal } from '../reveal'
import { startLink } from '../theme'

// Only monthly payments are taken online. Annual buyers go to the form until the annual amounts are confirmed. See README.
const PAY_API = 'https://pay.mycrm360.in'

const toast = (t) => window.__rzpToast && window.__rzpToast(t)

function PayButton({ plan }) {
  const [loading, setLoading] = useState(false)

  const pay = useCallback(async () => {
    if (!window.Razorpay) {
      alert('Payment gateway is loading. Please try again in a moment.')
      return
    }
    const amount = Math.round(plan.monthlyBase * 1.18)
    const billing = 'Monthly'
    setLoading(true)
    try {
      const res = await fetch(`${PAY_API}/api/payments/create-order`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount, planName: `${plan.name} (${billing})`, instituteId: `web_${plan.id}_${billing}` }),
      })
      const order = await res.json()
      if (!res.ok) throw new Error(order.error || 'Could not start payment')
      const options = {
        key: order.keyId,
        amount: order.amount,
        currency: order.currency,
        order_id: order.orderId,
        name: 'MYCRM360.in',
        description: `${plan.name} Plan — ${billing} Subscription`,
        image: 'https://mycrm360.in/favicon.ico',
        handler: async function (resp) {
          try {
            const verify = await (await fetch(`${PAY_API}/api/payments/verify`, {
              method: 'POST', headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                razorpay_order_id: resp.razorpay_order_id,
                razorpay_payment_id: resp.razorpay_payment_id,
                razorpay_signature: resp.razorpay_signature,
                instituteId: `web_${plan.id}_${billing}`,
              }),
            })).json()
            setLoading(false)
            if (!verify.verified) {
              toast({ type: 'error', message: "We couldn't verify this payment. Please contact support@mycrm360.in with your payment ID before assuming it went through." })
              return
            }
            toast({ type: 'success', message: `${plan.name} ${billing} subscription activated! You will receive a confirmation on WhatsApp shortly.`, paymentId: resp.razorpay_payment_id })
            const msg = encodeURIComponent(`✅ Payment Successful!\n\nPlan: MYCRM360.in ${plan.name} (${billing})\nAmount: ₹${amount.toLocaleString('en-IN')} (incl. GST)\nPayment ID: ${resp.razorpay_payment_id}\n\nPlease activate my account.`)
            setTimeout(() => window.open(`https://wa.me/917218181914?text=${msg}`, '_blank'), 1200)
          } catch {
            setLoading(false)
            toast({ type: 'error', message: 'Payment verification failed. Please contact support@mycrm360.in with your payment ID.' })
          }
        },
        modal: { ondismiss: () => setLoading(false) },
        prefill: { name: '', email: '', contact: '' },
        notes: { plan: plan.name, billing },
        theme: { color: plan.color },
        retry: { enabled: true, max_count: 3 },
      }
      const rzp = new window.Razorpay(options)
      rzp.on('payment.failed', function (r) {
        setLoading(false)
        toast({ type: 'error', message: r.error.description || 'Payment was not completed. No amount has been deducted.' })
      })
      rzp.open()
    } catch (err) {
      setLoading(false)
      toast({ type: 'error', message: err.message || 'Could not start payment. Please try again.' })
    }
  }, [plan])

  return (
    <button className={`btn btn-block ${plan.popular ? 'btn-pink' : 'btn-ink'}`} onClick={pay} disabled={loading}>
      {loading ? <><span className="spinner" /> Processing…</> : <>Pay ₹{Math.round(plan.monthlyBase * 1.18).toLocaleString('en-IN')}/mo incl. GST</>}
    </button>
  )
}

const SMS_USES = [
  ['Welcome every new student', '~100'],
  ['Arrival and leaving messages', '~2,000'],
  ['Test result alerts', '~1,500'],
  ['Fee received messages', '~1,400'],
]

const ADDONS = [
  ['phone', 'Your own parent app', 'An Android app with your name and logo. Attendance, marks, fees, remarks and queries for every parent.', 'parent-app', '/parent-app-for-coaching-classes/'],
  ['doc', 'Online tests', 'JEE, NEET, MHT-CET and class tests that students write inside your app, with automatic marking and reports.', 'online-tests', '/online-test-platform-for-coaching-classes/'],
]

export default function Pricing() {
  const [annual, setAnnual] = useState(false)
  const ref = useReveal()
  return (
    <section className="band band-mist" id="pricing">
      <div className="wrap reveal" ref={ref}>
        <div className="head center">
          <p className="eyebrow">Pricing</p>
          <h2 className="h-lg">Simple plans. Free onboarding. Cancel anytime.</h2>
          <div className="toggle" role="group" aria-label="Billing period">
            <button className={annual ? '' : 'on'} aria-pressed={!annual} onClick={() => setAnnual(false)}>Monthly</button>
            <button className={annual ? 'on' : ''} aria-pressed={annual} onClick={() => setAnnual(true)}>Annual<em>Save 19%</em></button>
          </div>
        </div>

        <div className="plans">
          {PLANS.map((p) => {
            const price = annual ? p.annualBase : p.monthlyBase
            return (
              <div key={p.id} className={`plan ${p.popular ? 'pop' : ''}`}>
                {p.popular && <span className="plan-badge">Most popular</span>}
                <h3>{p.name}</h3>
                <p className="who">{p.students}</p>
                <div className="price"><b>₹{price.toLocaleString('en-IN')}</b><span>/mo + GST</span></div>
                <p className="gst">₹{Math.round(price * 1.18).toLocaleString('en-IN')}/mo incl. GST{annual ? ' · billed annually' : ''} · Extra: {p.extra}</p>
                {p.smsBadge && <div className="gift">+ 5,000 free intro SMS in month 1</div>}
                <hr />
                <ul className="ticks">
                  {p.features.map((f) => <li key={f}><Icon name="check" size={18} stroke={2.4} />{f}</li>)}
                </ul>
                <div className="chips">
                  <span className="chip yes">{p.biometric}</span>
                  <span className={`chip ${p.whatsapp ? 'yes' : ''}`}>{p.whatsapp ? 'WhatsApp' : 'No WhatsApp'}</span>
                  <span className={`chip ${p.multiBranch ? 'yes' : ''}`}>{p.multiBranch ? 'Multi-branch' : 'Single branch'}</span>
                </div>
                {annual ? (
                  <a href={startLink(`annual-${p.id}`)} className={`btn btn-block ${p.popular ? 'btn-pink' : 'btn-ink'}`}>Talk to us</a>
                ) : p.id === 'enterprise' ? (
                  <a href={startLink('enterprise')} className="btn btn-ghost btn-block">Contact sales</a>
                ) : (
                  <PayButton plan={p} />
                )}
              </div>
            )
          })}
        </div>

        <div className="addons">
          <h3 className="h-md">Add to any plan</h3>
          {ADDONS.map(([icon, name, text, interest, page]) => (
            <div key={name} className="addon">
              <div className="ico"><Icon name={icon} size={22} /></div>
              <div>
                <h4>{name}</h4>
                <p>{text}</p>
                <p className="addon-links"><a href={startLink(interest)}>Ask for a quote</a><a href={page}>See how it works</a></p>
              </div>
            </div>
          ))}
        </div>

        <div className="price-notes">
          <span>All prices exclude 18% GST.</span>
          <span>AI test-paper credits, extra message packs and biometric devices are charged separately — <a href="https://wa.me/917218181914?text=I%20want%20to%20know%20about%20add-ons" target="_blank" rel="noopener noreferrer">ask for a quote</a>.</span>
        </div>

        <div className="offer">
          <div>
            <h3>Starter intro offer: <b>5,000 free SMS</b> in month one.</h3>
            <p>On top of the regular 500 a month — 5,500 messages to make a strong first impression. New Starter subscribers only · one-time credit · no card needed.</p>
          </div>
          <div className="offer-uses">
            {SMS_USES.map(([l, n]) => <div key={l}><span>{l}</span><b>{n}</b></div>)}
          </div>
          <a href={startLink('offer')} className="btn btn-pink">Claim the offer</a>
        </div>
      </div>
    </section>
  )
}
