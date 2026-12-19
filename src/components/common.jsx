import { v } from '../theme'
import { useFadeIn } from '../useFadeIn'

export const Badge = ({ children, dark = false }) => (
  <div
    style={{
      display: 'inline-flex', alignItems: 'center', gap: 7, marginBottom: 18,
      background: dark ? 'rgba(59,130,246,0.15)' : v.blueSoft,
      border: `1px solid ${dark ? 'rgba(96,165,250,0.35)' : v.blue + '44'}`,
      borderRadius: 99, padding: '6px 14px',
    }}
  >
    <span style={{ width: 7, height: 7, borderRadius: '50%', background: dark ? '#60a5fa' : v.blue, display: 'block', animation: 'pulse-dot 2s ease infinite' }} />
    <span style={{ fontSize: 12, fontWeight: 700, color: dark ? '#93c5fd' : v.blue, letterSpacing: '0.08em', textTransform: 'uppercase', fontFamily: "'Plus Jakarta Sans',sans-serif" }}>
      {children}
    </span>
  </div>
)

export const Section = ({ children, style = {}, id }) => {
  const ref = useFadeIn()
  return (
    <section id={id} ref={ref} className="fade-up" style={{ maxWidth: 1140, margin: '0 auto', padding: '96px 24px', ...style }}>
      {children}
    </section>
  )
}

export const H2 = ({ children, dark = false, style = {} }) => (
  <h2
    style={{
      fontFamily: 'Fraunces,serif', fontSize: 'clamp(28px,4.5vw,52px)', fontWeight: 900,
      letterSpacing: '-0.02em', lineHeight: 1.12, color: dark ? v.textLight : v.textDark, marginBottom: 16, ...style,
    }}
  >
    {children}
  </h2>
)

export const Check = ({ color, size = 22 }) => (
  <div style={{ width: size, height: size, borderRadius: 7, background: `${color}18`, border: `1px solid ${color}30`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
    <span style={{ fontSize: 11, color, fontWeight: 900 }}>✓</span>
  </div>
)

export const GridBg = ({ size = 48, opacity = 0.07, color = '59,130,246' }) => (
  <div
    style={{
      position: 'absolute', inset: 0,
      backgroundImage: `linear-gradient(rgba(${color},${opacity}) 1px,transparent 1px),linear-gradient(90deg,rgba(${color},${opacity}) 1px,transparent 1px)`,
      backgroundSize: `${size}px ${size}px`, pointerEvents: 'none',
    }}
  />
)

export const Logo = ({ size = 38, font = 19 }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
    <div style={{ width: size, height: size, borderRadius: size * 0.29, background: 'linear-gradient(135deg,#1a56db,#3b82f6)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 14px rgba(59,130,246,0.42)' }}>
      <span style={{ fontFamily: 'Fraunces,serif', fontWeight: 900, fontSize: size * 0.47, color: '#fff' }}>M</span>
    </div>
    <span style={{ fontFamily: 'Fraunces,serif', fontWeight: 800, fontSize: font, color: '#fff' }}>
      myCRM<span style={{ color: '#60a5fa' }}>360</span>
    </span>
  </div>
)
