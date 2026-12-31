import { useEffect, useState } from 'react'
import { Nav, Hero } from '../components/Top'
import { Day, Tour } from '../components/Product'
import { TestPrep, OnlineTests, ParentApp, Modules } from '../components/Spotlights'
import Pricing from '../components/Pricing'
import { Outcomes, About, Faq, Final, Footer, Toast } from '../components/Bottom'

export default function Home() {
  const [toast, setToast] = useState(null)

  // Load Razorpay checkout once.
  useEffect(() => {
    if (document.getElementById('rzp-script')) return
    const s = document.createElement('script')
    s.id = 'rzp-script'
    s.src = 'https://checkout.razorpay.com/v1/checkout.js'
    s.async = true
    document.body.appendChild(s)
  }, [])

  // Payment buttons report success/failure through this global.
  useEffect(() => {
    window.__rzpToast = setToast
    return () => {
      delete window.__rzpToast
    }
  }, [])

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Day />
        <Tour />
        <TestPrep />
        <OnlineTests />
        <ParentApp />
        <Modules />
        <Outcomes />
        <Pricing />
        <About />
        <Faq />
        <Final />
      </main>
      <Footer />
      <Toast toast={toast} onClose={() => setToast(null)} />
    </>
  )
}
