import { Nav } from '../components/Top'
import { TabMock } from '../components/Product'
import { ExamMock, PaperDemo, PhoneMock } from '../components/Spotlights'
import { Final, Footer } from '../components/Bottom'
import Icon from '../components/Icon'
import { FEATURES } from '../content/features'
import { INTERESTS } from '../leads'
import { startLink } from '../theme'

const ENGLISH = {
  prices: 'See pricing',
  otherLanguage: ['ही माहिती मराठीत वाचा', 'mr'],
  sample: 'Sample data',
  faq: 'Common questions',
  more: 'Also in MYCRM360.in',
  finalTitle: 'See it with your own classes.',
  finalLead: 'Tell us about your institute and we will show you how it would work for you.',
}

function Picture({ name, sample }) {
  if (name === 'paper') return <PaperDemo />
  if (name === 'exam') return <ExamMock />
  if (name === 'phone') return <PhoneMock />
  return <div className="feature-mock"><TabMock id={name} /><p className="sample">{sample}</p></div>
}

export default function Feature({ page }) {
  const others = FEATURES.filter((f) => f !== page)
  const text = page.text ?? ENGLISH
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
                {/* The form page is in English; other languages use the form at the end of their own page. */}
                <a href={page.lang ? '#book' : startLink(page.interest)} className="btn btn-pink">{text.cta ?? INTERESTS[page.interest].title} <Icon name="arrow" size={18} /></a>
                <a href="/#pricing" className="btn btn-line">{text.prices}</a>
              </div>
              {page.translation && <a href={page.translation} lang={text.otherLanguage[1]} hrefLang={text.otherLanguage[1]} className="other-language">{text.otherLanguage[0]}</a>}
            </div>
            <Picture name={page.picture} sample={text.sample} />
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
              {page.details.items.map(([icon, h, p, link]) => (
                <div key={h} className="mod"><div className="ico"><Icon name={icon} size={22} /></div><h3>{link ? <a href={link}>{h}</a> : h}</h3><p>{p}</p></div>
              ))}
            </div>
          </div>
        </section>

        {page.guide && (
          <section className="band">
            <div className="wrap">
              <div className="head"><h2 className="h-lg">{page.guide.heading}</h2><p className="lead">{page.guide.lead}</p></div>
              <div className="mods guide">
                {page.guide.items.map(([h, p]) => <div key={h} className="mod"><h3>{h}</h3><p>{p}</p></div>)}
              </div>
            </div>
          </section>
        )}

        <section className={page.guide ? 'band band-mist' : 'band'}>
          <div className="wrap">
            <div className="head center"><h2 className="h-lg">{text.faq}</h2></div>
            <div className="faq">
              {page.faqs.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
            </div>
            <nav className="more" aria-label={text.more}>
              <h2 className="h-md">{text.more}</h2>
              {others.map((f) => <a key={f.path} href={f.path}>{f.navLabel}<Icon name="arrow" size={16} /></a>)}
            </nav>
          </div>
        </section>
        <Final interest={page.interest} title={text.finalTitle} lead={text.finalLead} formText={text.form} />
      </main>
      <Footer />
    </>
  )
}
