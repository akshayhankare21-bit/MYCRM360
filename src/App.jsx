import { useEffect, useState } from 'react'
import GlobalStyles from './components/GlobalStyles'
import Nav from './components/Nav'
import Hero from './components/Hero'
import { Problem, Solution } from './components/ProblemSolution'
import TestPrep from './components/TestPrep'
import ParentApp from './components/ParentApp'
import Modules from './components/Modules'
import Pricing from './components/Pricing'
import { Stats, SmsOffer, Results, About, FinalCta, Footer, Toast } from './components/Sections'

export default function App() {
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
      <GlobalStyles />
      <Nav />
      <main>
        <Hero />
        <Problem />
        <Solution />
        <TestPrep />
        <ParentApp />
        <Modules />
        <Stats />
        <Pricing />
        <SmsOffer />
        <Results />
        <About />
        <FinalCta />
      </main>
      <Footer />
      <Toast toast={toast} onClose={() => setToast(null)} />
    </>
  )
}
