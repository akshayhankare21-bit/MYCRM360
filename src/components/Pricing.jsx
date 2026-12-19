import { useCallback, useState } from 'react'
import { v } from '../theme'
import { Badge, Section, H2, Check } from './common'

const PLANS = [
  {
    id: 'starter', name: 'Starter', icon: '🌱', color: '#059669', colorSoft: 'rgba(5,150,105,0.10)', colorBorder: 'rgba(5,150,105,0.25)',
    monthlyBase: 799, annualBase: 649, popular: false, students: 'Up to 100 students', extra: '₹10/extra student',
    sms: '500 SMS/month', smsBadge: '+ 5,000 FREE intro SMS 🎁', biometric: '1 device', whatsapp: false, multiBranch: false,
    features: ['Student & fee management', 'Biometric attendance (1 device)', '500 SMS/month', '5,000 intro SMS (one-time gift)', 'Parent SMS alerts', 'Fee due reminders', 'Test score notifications', 'Basic reports & dashboard'],
    cta: 'Start Free Trial', ctaHref: 'mailto:support@mycrm360.in?subject=Starter%20Trial%20Request',
  },
  {
    id: 'growth', name: 'Growth', icon: '🚀', color: v.blue, colorSoft: 'rgba(26,86,219,0.12)', colorBorder: 'rgba(26,86,219,0.35)',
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
          name: 'myCRM360',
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
              const msg = encodeURIComponent(`✅ Subscription Activated!\n\nPlan: myCRM360 ${plan.name} (Auto-renew)\nSubscription ID: ${resp.razorpay_subscription_id}\nPayment ID: ${resp.razorpay_payment_id}\n\nPlease activate my account.`)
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
        name: 'myCRM360',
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
            const msg = encodeURIComponent(`✅ Payment Successful!\n\nPlan: myCRM360 ${plan.name} (${billing})\nAmount: ₹${amount.toLocaleString('en-IN')} (incl. GST)\nPayment ID: ${resp.razorpay_payment_id}\n\nPlease activate my account.`)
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
        <label style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10, fontSize: 12.5, color: v.textMid, cursor: 'pointer', userSelect: 'none' }}>
          <input type="checkbox" checked={autoRenew} onChange={(e) => setAutoRenew(e.target.checked)} style={{ width: 14, height: 14, cursor: 'pointer' }} />
          🔁 Auto-renew (bills automatically each month, cancel anytime)
        </label>
      )}
      <button
        className="rzp-btn-pay"
        onClick={pay}
        disabled={loading}
        style={{
          background: popular ? `linear-gradient(135deg,${plan.color},${v.blueBright})` : `${plan.color}14`,
          color: popular ? '#fff' : plan.color,
          border: popular ? 'none' : `2px solid ${plan.color}55`,
          boxShadow: popular ? `0 6px 24px ${plan.color}55` : 'none',
        }}
      >
        {loading ? (
          <><div className="rzp-spinner" /> Processing…</>
        ) : showAutoRenew ? (
          <>🔁 Auto-renew ₹{(AUTORENEW_DISPLAY[plan.id] || 0).toLocaleString('en-IN')}<span style={{ fontSize: 12, opacity: 0.8 }}>/mo incl. GST</span></>
        ) : (
          <>💳 Pay ₹{Math.round((annual ? plan.annualBase : plan.monthlyBase) * 1.18).toLocaleString('en-IN')}<span style={{ fontSize: 12, opacity: 0.8 }}>/mo incl. GST</span></>
        )}
      </button>
    </div>
  )
}

export default function Pricing() {
  const [annual, setAnnual] = useState(false)
  return (
    <div style={{ background: `linear-gradient(180deg,${v.bg} 0%,${v.surfaceBlue} 100%)` }} id="pricing">
      <Section>
        <div style={{ textAlign: 'center', marginBottom: 52 }}>
          <Badge>Simple Pricing</Badge>
          <H2>
            Pick the Plan That <span style={{ color: v.blue }}>Fits Your Institute</span>
          </H2>
          <p style={{ fontSize: 17, color: v.textMid, maxWidth: 520, margin: '0 auto 32px', lineHeight: 1.65 }}>All plans include a free onboarding session. No hidden charges. Cancel anytime.</p>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 0, background: v.surface, border: `1.5px solid ${v.border}`, borderRadius: 12, padding: 4, boxShadow: '0 2px 12px rgba(26,86,219,0.08)' }}>
            <button className="pricing-toggle-btn" style={{ background: annual ? 'transparent' : v.blue, color: annual ? v.textDim : '#fff' }} onClick={() => setAnnual(false)}>Monthly</button>
            <button className="pricing-toggle-btn" style={{ background: annual ? v.blue : 'transparent', color: annual ? '#fff' : v.textDim, position: 'relative' }} onClick={() => setAnnual(true)}>
              Annual
              <span style={{ position: 'absolute', top: -10, right: -6, background: '#059669', color: '#fff', fontSize: 9, fontWeight: 800, borderRadius: 99, padding: '2px 6px', letterSpacing: '0.05em' }}>SAVE 19%</span>
            </button>
          </div>
        </div>

        <div className="pricing-three" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 20, alignItems: 'start', marginBottom: 60 }}>
          {PLANS.map((p) => {
            const price = annual ? p.annualBase : p.monthlyBase
            const withGst = Math.round(price * 1.18)
            return (
              <div key={p.id} className="pricing-card" style={{ background: p.popular ? `linear-gradient(160deg,${v.bgDeep} 0%,${v.bgDeepAlt} 100%)` : v.surface, border: p.popular ? `2px solid ${p.color}` : `1.5px solid ${v.border}`, borderRadius: 24, overflow: 'hidden', boxShadow: p.popular ? `0 20px 60px rgba(26,86,219,0.28), 0 0 0 1px ${p.color}55` : '0 4px 20px rgba(26,86,219,0.06)', position: 'relative' }}>
                {p.popular && (
                  <div style={{ background: `linear-gradient(90deg,${p.color},#60a5fa)`, textAlign: 'center', padding: '8px 0', fontSize: 12, fontWeight: 800, color: '#fff', letterSpacing: '0.08em' }}>⭐ MOST POPULAR</div>
                )}
                <div style={{ padding: '28px 28px 32px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
                    <div style={{ width: 48, height: 48, borderRadius: 14, background: p.colorSoft, border: `1px solid ${p.colorBorder}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24 }}>{p.icon}</div>
                    <div>
                      <div style={{ fontFamily: 'Fraunces,serif', fontSize: 22, fontWeight: 900, color: p.popular ? v.textLight : v.textDark }}>{p.name}</div>
                      <div style={{ fontSize: 12, color: p.popular ? 'rgba(147,197,253,0.6)' : v.textDim, fontWeight: 600 }}>{p.students}</div>
                    </div>
                  </div>
                  <div style={{ marginBottom: 6 }}>
                    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 4 }}>
                      <span style={{ fontFamily: 'Fraunces,serif', fontSize: 'clamp(32px,4vw,44px)', fontWeight: 900, color: p.popular ? '#60a5fa' : p.color, lineHeight: 1 }}>₹{price.toLocaleString('en-IN')}</span>
                      <span style={{ fontSize: 14, color: p.popular ? 'rgba(147,197,253,0.55)' : v.textDim, paddingBottom: 6, fontWeight: 600 }}>/mo + GST</span>
                    </div>
                    <div style={{ fontSize: 13, color: p.popular ? 'rgba(147,197,253,0.5)' : v.textDim, marginTop: 4, fontWeight: 600 }}>
                      ₹{withGst.toLocaleString('en-IN')}/mo incl. GST
                      {annual && <span style={{ marginLeft: 8, color: '#059669', fontWeight: 800, fontSize: 12 }}>✦ Annual deal</span>}
                    </div>
                    <div style={{ fontSize: 12, color: p.popular ? 'rgba(147,197,253,0.4)' : '#94a3b8', marginTop: 3, fontWeight: 500 }}>Extra: {p.extra}</div>
                  </div>
                  {p.smsBadge && (
                    <div style={{ background: 'rgba(5,150,105,0.12)', border: '1px solid rgba(5,150,105,0.3)', borderRadius: 10, padding: '8px 12px', marginTop: 12, marginBottom: 4 }}>
                      <span style={{ fontSize: 12, color: '#059669', fontWeight: 800 }}>🎁 {p.smsBadge}</span>
                    </div>
                  )}
                  <div style={{ height: 1, background: p.popular ? 'rgba(255,255,255,0.08)' : v.border, margin: '20px 0' }} />
                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 28 }}>
                    {p.features.map((f) => (
                      <li key={f} style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                        <Check color={p.color} />
                        <span style={{ fontSize: 13.5, color: p.popular ? '#93c5fd' : v.textMid, lineHeight: 1.55, fontWeight: 500 }}>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 24 }}>
                    {[`📱 ${p.biometric}`, p.whatsapp ? '✅ WhatsApp' : '❌ WhatsApp', p.multiBranch ? '✅ Multi-Branch' : '❌ Multi-Branch'].map((t) => (
                      <span key={t} style={{ fontSize: 11, fontWeight: 700, background: p.popular ? 'rgba(255,255,255,0.07)' : v.blueSoft, border: `1px solid ${p.popular ? 'rgba(255,255,255,0.12)' : v.border}`, color: p.popular ? '#93c5fd' : v.textMid, borderRadius: 99, padding: '4px 10px' }}>{t}</span>
                    ))}
                  </div>
                  {p.id === 'starter' || p.id === 'growth' ? (
                    <PayButton plan={p} annual={annual} />
                  ) : (
                    <a href={p.ctaHref} target="_blank" rel="noopener noreferrer" className="btn-outline" style={{ width: '100%', justifyContent: 'center' }}>📞 {p.cta}</a>
                  )}
                </div>
              </div>
            )
          })}
        </div>
        <p style={{ textAlign: 'center', fontSize: 13, color: v.textDim, marginTop: -32, marginBottom: 0 }}>* All prices exclude GST (18%). GST applicable as per Indian tax laws.</p>
        <p style={{ textAlign: 'center', fontSize: 13, color: v.textDim, marginTop: 8 }}>Test-paper AI credits, extra messaging packs, the branded parent app and biometric devices are available as add-ons — <a href="https://wa.me/917218181914?text=I%20want%20to%20know%20about%20add-ons" target="_blank" rel="noopener noreferrer" style={{ color: v.blue, fontWeight: 700 }}>ask for a quote</a>.</p>
      </Section>
    </div>
  )
}
