import { Nav } from '../components/Top'
import { TabMock } from '../components/Product'
import { ExamMock, PaperDemo, PhoneMock } from '../components/Spotlights'
import { Final, Footer } from '../components/Bottom'
import Icon from '../components/Icon'
import { FEATURES } from '../content/features'
import { INTERESTS } from '../leads'
import { startLink } from '../theme'

function Picture({ name }) {
  if (name === 'paper') return <PaperDemo />
  if (name === 'exam') return <ExamMock />
  if (name === 'phone') return <PhoneMock />
  return <div className="feature-mock"><TabMock id={name} /><p className="sample">Sample data</p></div>
}

export default function Feature({ page }) {
  const others = FEATURES.filter((f) => f !== page)
  return (
    <>
      <Nav />
      <main>
        <section className="hero page-hero">
          <div className="wrap page-hero-grid">
            <div>
              <p className="eyebrow">{page.eyebrow}</p>
              <h1 className="h-lg">{page.h1}</h1>
              <p className="lead">{page.lead}</p>
              <div className="hero-ctas">
                <a href={startLink(page.interest)} className="btn btn-pink">{INTERESTS[page.interest].title} <Icon name="arrow" size={18} /></a>
                <a href="/#pricing" className="btn btn-line">See pricing</a>
              </div>
            </div>
            <Picture name={page.picture} />
          </div>
        </section>

        <section className="band">
          <div className="wrap">
            <div className="head"><h2 className="h-lg">{page.steps.heading}</h2></div>
            <ol className="day steps">
              {page.steps.items.map(([h, p]) => <li key={h} className="day-step"><h3 className="h-md">{h}</h3><p>{p}</p></li>)}
            </ol>
          </div>
        </section>

        <section className="band band-mist">
          <div className="wrap">
            <div className="head"><h2 className="h-lg">{page.details.heading}</h2></div>
            <div className="mods">
              {page.details.items.map(([icon, h, p]) => (
                <div key={h} className="mod"><div className="ico"><Icon name={icon} size={22} /></div><h3>{h}</h3><p>{p}</p></div>
              ))}
            </div>
          </div>
        </section>

        <section className="band">
          <div className="wrap">
            <div className="head center"><h2 className="h-lg">Common questions</h2></div>
            <div className="faq">
              {page.faqs.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
            </div>
            <nav className="more" aria-label="More features">
              <h2 className="h-md">Also in MYCRM360.in</h2>
              {others.map((f) => <a key={f.path} href={f.path}>{f.navLabel}<Icon name="arrow" size={16} /></a>)}
            </nav>
          </div>
        </section>
        <Final interest={page.interest} title="See it with your own classes." lead="Tell us about your institute and we will show you how it would work for you." />
      </main>
      <Footer />
    </>
  )
}
