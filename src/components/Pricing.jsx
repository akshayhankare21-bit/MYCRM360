import { useCallback, useState } from 'react'
import Icon from './Icon'
import { useReveal } from '../reveal'

const PLANS = [
  {
    id: 'starter', name: 'Starter', icon: '🌱', color: '#059669', colorSoft: 'rgba(5,150,105,0.10)', colorBorder: 'rgba(5,150,105,0.25)',
    monthlyBase: 799, annualBase: 649, popular: false, students: 'Up to 100 students', extra: '₹10/extra student',
    sms: '500 SMS/month', smsBadge: '+ 5,000 FREE intro SMS 🎁', biometric: '1 device', whatsapp: false, multiBranch: false,
    features: ['Student & fee management', 'Biometric attendance (1 device)', '500 SMS/month', '5,000 intro SMS (one-time gift)', 'Parent SMS alerts', 'Fee due reminders', 'Test score notifications', 'Basic reports & dashboard'],
    cta: 'Start Free Trial', ctaHref: 'mailto:support@mycrm360.in?subject=Starter%20Trial%20Request',
  },
  {
    id: 'growth', name: 'Growth', icon: '🚀', color: '#1a56db', colorSoft: 'rgba(26,86,219,0.12)', colorBorder: 'rgba(26,86,219,0.35)',
    monthlyBase: 2499, annualBase: 1999, popular: true, students: 'Up to 500 students', extra: '₹12/extra student',
    sms: '2,000 SMS/month', smsBadge: null, biometric: '2 devices', whatsapp: true, multiBranch: false,
    features: ['Everything in Starter', 'Up to 500 students', 'Biometric attendance (2 devices)', '2,000 SMS/month', 'WhatsApp notifications', 'Staff attendance & payroll', 'Batch & schedule management', 'Advanced analytics'],
    cta: 'Book Free Demo', ctaHref: 'https://wa.me/917218181914?text=I%20want%20to%20know%20about%20Growth%20Plan',
  },
  {
    id: 'enterprise', name: 'Enterprise', icon: '🏆', color: '#7c3aed', colorSoft: 'rgba(124,58,237,0.10)', colorBorder: 'rgba(124,58,237,0.28)',
    monthlyBase: 6999, annualBase: 5599, popular: false, students: '2,000+ students', extra: '₹10/extra student',
    sms: 'Unlimited SMS', smsBadge: null, biometric: '4 devices', whatsapp: true, multiBranch: true,
    features: ['Everything in Growth', '2,000+ students', 'Biometric attendance (4 devices)', 'Unlimited SMS', 'Multi-branch management', 'WhatsApp + SMS automation', 'Custom reports & exports', 'Priority onboarding & support'],
    cta: 'Contact Sales', ctaHref: 'https://wa.me/917218181914?text=I%20want%20to%20know%20about%20Enterprise%20Plan',
  },
]

// ── Payment config — unchanged from the live site ──────────────────────────
const PAY_API = 'https://pay.mycrm360.in'
const RZP_PLAN_IDS = { starter: 'plan_T7IFmS1T8u2T34', growth: 'plan_T7IGk4NLpB5qOX', enterprise: 'plan_T7IHXuM8trE9ME' }
// NOTE: auto-renew amounts below come from the Razorpay plans and do not match the displayed prices. See README.
const AUTORENEW_DISPLAY = { starter: 799, growth: 1399, enterprise: 3999 }

const toast = (t) => window.__rzpToast && window.__rzpToast(t)

function PayButton({ plan, annual }) {
  const [loading, setLoading] = useState(false)
  const [autoRenew, setAutoRenew] = useState(false)

  const pay = useCallback(async () => {
    if (!window.Razorpay) {
      alert('Payment gateway is loading. Please try again in a moment.')
      return
    }
    const base = annual ? plan.annualBase : plan.monthlyBase
    const amount = Math.round(base * 1.18)
    const billing = annual ? 'Annual' : 'Monthly'
    const useSubscription = annual && autoRenew
    setLoading(true)
    try {
      if (useSubscription) {
        const planId = RZP_PLAN_IDS[plan.id]
        if (!planId) throw new Error("Auto-renew isn't set up for this plan yet.")
        const res = await fetch(`${PAY_API}/api/payments/create-subscription`, {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ planId, instituteId: `web_${plan.id}_autorenew` }),
        })
        const data = await res.json()
        if (!res.ok) throw new Error(data.error || 'Could not start subscription')
        const options = {
          key: data.keyId,
          subscription_id: data.subscriptionId,
          name: 'MYCRM360.in',
          description: `${plan.name} Plan — Auto-renewing Subscription`,
          image: 'https://mycrm360.in/favicon.ico',
          handler: async function (resp) {
            try {
              const verify = await (await fetch(`${PAY_API}/api/payments/verify-subscription`, {
                method: 'POST', headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  razorpay_subscription_id: resp.razorpay_subscription_id,
                  razorpay_payment_id: resp.razorpay_payment_id,
                  razorpay_signature: resp.razorpay_signature,
                  instituteId: `web_${plan.id}_autorenew`,
                }),
              })).json()
              setLoading(false)
              if (!verify.verified) {
                toast({ type: 'error', message: "We couldn't verify this subscription. Please contact support@mycrm360.in with your payment ID before assuming it went through." })
                return
              }
              toast({ type: 'success', message: `${plan.name} auto-renewing subscription activated! You will receive a confirmation on WhatsApp shortly.`, paymentId: resp.razorpay_payment_id })
              const msg = encodeURIComponent(`✅ Subscription Activated!\n\nPlan: MYCRM360.in ${plan.name} (Auto-renew)\nSubscription ID: ${resp.razorpay_subscription_id}\nPayment ID: ${resp.razorpay_payment_id}\n\nPlease activate my account.`)
              setTimeout(() => window.open(`https://wa.me/917218181914?text=${msg}`, '_blank'), 1200)
            } catch {
              setLoading(false)
              toast({ type: 'error', message: 'Subscription verification failed. Please contact support@mycrm360.in with your payment ID.' })
            }
          },
          modal: { ondismiss: () => setLoading(false) },
          prefill: { name: '', email: '', contact: '' },
          notes: { plan: plan.name, billing: 'auto-renew' },
          theme: { color: plan.color },
        }
        const rzp = new window.Razorpay(options)
        rzp.on('payment.failed', function (r) {
          setLoading(false)
          toast({ type: 'error', message: r.error.description || 'Payment was not completed. No amount has been deducted.' })
        })
        rzp.open()
        return
      }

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
  }, [plan, annual, autoRenew])

  const popular = plan.popular
  const canAutoRenew = annual && !!RZP_PLAN_IDS[plan.id]
  const showAutoRenew = annual && autoRenew

  return (
    <div>
      {canAutoRenew && (
        <label className="autorenew">
          <input type="checkbox" checked={autoRenew} onChange={(e) => setAutoRenew(e.target.checked)} />
          Auto-renew (bills automatically, cancel anytime)
        </label>
      )}
      <button className={`btn btn-block ${popular ? 'btn-pink' : 'btn-ink'}`} onClick={pay} disabled={loading}>
        {loading ? (
          <><span className="spinner" /> Processing…</>
        ) : showAutoRenew ? (
          <>Auto-renew ₹{(AUTORENEW_DISPLAY[plan.id] || 0).toLocaleString('en-IN')}/mo incl. GST</>
        ) : (
          <>Pay ₹{Math.round((annual ? plan.annualBase : plan.monthlyBase) * 1.18).toLocaleString('en-IN')}/mo incl. GST</>
        )}
      </button>
    </div>
  )
}

const SMS_USES = [
  ['Welcome every new student', '~100'],
  ['Fee due reminders', '~2,000'],
  ['Test result alerts', '~1,500'],
  ['Schedule and holiday updates', '~1,400'],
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
                {p.id === 'starter' || p.id === 'growth' ? (
                  <PayButton plan={p} annual={annual} />
                ) : (
                  <a href={p.ctaHref} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-block">{p.cta}</a>
                )}
              </div>
            )
          })}
        </div>

        <div className="price-notes">
          <span>All prices exclude 18% GST.</span>
          <span>AI test-paper credits, extra message packs, the branded parent app and biometric devices are available as add-ons — <a href="https://wa.me/917218181914?text=I%20want%20to%20know%20about%20add-ons" target="_blank" rel="noopener noreferrer">ask for a quote</a>.</span>
        </div>

        <div className="offer">
          <div>
            <h3>Starter intro offer: <b>5,000 free SMS</b> in month one.</h3>
            <p>On top of the regular 500 a month — 5,500 messages to make a strong first impression. New Starter subscribers only · one-time credit · no card needed.</p>
          </div>
          <div className="offer-uses">
            {SMS_USES.map(([l, n]) => <div key={l}><span>{l}</span><b>{n}</b></div>)}
          </div>
          <a href="mailto:support@mycrm360.in?subject=Starter%20Trial%20Request" className="btn btn-pink">Claim the offer</a>
        </div>
      </div>
    </section>
  )
}
