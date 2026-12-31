import { useSyncExternalStore } from 'react'
import { Nav } from '../components/Top'
import { Footer } from '../components/Bottom'
import Icon from '../components/Icon'
import LeadForm from '../components/LeadForm'
import { INTERESTS, interestFromUrl } from '../leads'

const never = () => () => {}

const NEXT = [
  'We call or WhatsApp you to understand your classes and branches.',
  'We show you the system live and answer your questions.',
  'You try it free for 7 days. We help you set it up.',
]

export default function Start() {
  // The ready-made page is the same for everyone; the address says which button brought them here.
  const interest = useSyncExternalStore(never, interestFromUrl, () => 'demo')
  return (
    <>
      <Nav />
      <main>
        <section className="hero page-hero start">
          <div className="wrap page-hero-grid">
            <div>
              <h1 className="h-lg">{INTERESTS[interest].title}</h1>
              <p className="lead">Tell us a little about your institute. It takes less than a minute.</p>
              <h2 className="h-md">What happens next</h2>
              <ul className="ticks">
                {NEXT.map((t) => <li key={t}><Icon name="check" size={18} stroke={2.4} />{t}</li>)}
              </ul>
            </div>
            <LeadForm interest={interest} />
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
