import { v } from '../theme'

export default function GlobalStyles() {
  return (
    <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Fraunces:wght@700;800;900&display=swap');
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    html { scroll-behavior: smooth; scroll-padding-top: 76px; }
    body { background: ${v.bg}; color: ${v.textDark}; font-family: 'Plus Jakarta Sans', sans-serif; overflow-x: hidden; }

    .fade-up { opacity: 0; transform: translateY(28px); transition: opacity 0.75s ease, transform 0.75s ease; }
    .fade-up.visible { opacity: 1; transform: translateY(0); }

    .btn-primary {
      display: inline-flex; align-items: center; gap: 8px;
      background: ${v.blue}; color: #fff;
      padding: 14px 28px; border-radius: 12px;
      font-family: 'Plus Jakarta Sans', sans-serif; font-size: 15px; font-weight: 700;
      border: none; cursor: pointer; text-decoration: none; letter-spacing: -0.01em;
      transition: background 0.18s, transform 0.18s, box-shadow 0.18s;
      box-shadow: 0 4px 18px rgba(26,86,219,0.32);
    }
    .btn-primary:hover { background: ${v.blueLight}; transform: translateY(-2px); box-shadow: 0 8px 32px rgba(26,86,219,0.48); }

    .btn-outline {
      display: inline-flex; align-items: center; gap: 8px;
      background: transparent; color: ${v.blue};
      padding: 13px 28px; border-radius: 12px;
      font-family: 'Plus Jakarta Sans', sans-serif; font-size: 15px; font-weight: 700;
      border: 2px solid ${v.blue}; cursor: pointer; text-decoration: none;
      transition: background 0.18s, transform 0.18s, color 0.18s;
    }
    .btn-outline:hover { background: ${v.blue}; color: #fff; transform: translateY(-2px); }

    .btn-outline-light {
      display: inline-flex; align-items: center; gap: 8px;
      background: transparent; color: #fff;
      padding: 13px 28px; border-radius: 12px;
      font-family: 'Plus Jakarta Sans', sans-serif; font-size: 15px; font-weight: 700;
      border: 2px solid rgba(255,255,255,0.35); cursor: pointer; text-decoration: none;
      transition: background 0.18s, border-color 0.18s, transform 0.18s;
    }
    .btn-outline-light:hover { background: rgba(255,255,255,0.12); border-color: rgba(255,255,255,0.7); transform: translateY(-2px); }

    .btn-ghost {
      display: inline-flex; align-items: center; gap: 6px;
      background: rgba(255,255,255,0.08); color: #fff;
      padding: 9px 18px; border-radius: 10px;
      font-family: 'Plus Jakarta Sans', sans-serif; font-size: 14px; font-weight: 700;
      border: 1.5px solid rgba(255,255,255,0.18); cursor: pointer; text-decoration: none;
      transition: background 0.18s, border-color 0.18s;
    }
    .btn-ghost:hover { background: rgba(255,255,255,0.18); border-color: rgba(255,255,255,0.4); }

    .nav-link { font-size: 14px; font-weight: 600; color: rgba(255,255,255,0.7); text-decoration: none; transition: color 0.15s; }
    .nav-link:hover { color: #fff; }

    @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-12px)} }
    @keyframes pulse-dot { 0%,100%{opacity:.6;transform:scale(1)} 50%{opacity:1;transform:scale(1.3)} }
    @keyframes slide-in { from{opacity:0;transform:translateY(40px)} to{opacity:1;transform:translateY(0)} }
    @keyframes shimmer { 0%{background-position:-200% center} 100%{background-position:200% center} }
    @keyframes rzp-spin { to{transform:rotate(360deg)} }
    .rzp-btn-pay {
      display:inline-flex; align-items:center; justify-content:center; gap:8px;
      width:100%; padding:14px 24px; border-radius:12px; border:none;
      font-family:'Plus Jakarta Sans',sans-serif; font-size:15px; font-weight:700;
      cursor:pointer; text-decoration:none; letter-spacing:-0.01em;
      transition:background 0.2s, transform 0.18s, box-shadow 0.18s;
    }
    .rzp-btn-pay:disabled { opacity:0.65; cursor:not-allowed; transform:none !important; }
    .rzp-spinner { width:16px; height:16px; border:2.5px solid rgba(255,255,255,0.35);
      border-top-color:#fff; border-radius:50%; animation:rzp-spin .7s linear infinite; }

    .problem-card { transition: all .22s ease; cursor: default; }
    .problem-card:hover { transform: translateY(-3px); border-color: ${v.red} !important; background: ${v.redSoft} !important; }

    .feature-card { transition: all .25s ease; cursor: default; }
    .feature-card:hover { transform: translateY(-4px); box-shadow: 0 16px 48px rgba(26,86,219,0.13) !important; border-color: ${v.blue} !important; }

    .dark-card { transition: all .22s ease; cursor: default; }
    .dark-card:hover { transform: translateY(-3px); border-color: rgba(96,165,250,0.5) !important; background: rgba(59,130,246,0.12) !important; }

    .result-item { transition: all .2s ease; cursor: default; }
    .result-item:hover { background: ${v.greenSoft} !important; border-color: ${v.green} !important; }

    .stat-box { transition: all .22s ease; cursor: default; }
    .stat-box:hover { transform: translateY(-4px); background: ${v.blue} !important; }
    .stat-box:hover .stat-num { color: #fff !important; }
    .stat-box:hover .stat-label { color: rgba(255,255,255,0.75) !important; }

    .pricing-card { transition: all .28s cubic-bezier(.4,0,.2,1); cursor: default; }
    .pricing-card:hover { transform: translateY(-6px); }

    .pricing-toggle-btn { cursor: pointer; border: none; font-family: 'Plus Jakarta Sans', sans-serif; font-weight: 700; font-size: 14px; padding: 8px 22px; border-radius: 8px; transition: all .2s ease; }

    .exam-tab { cursor: pointer; border: none; font-family: 'Plus Jakarta Sans', sans-serif; font-weight: 700; font-size: 13px; padding: 8px 14px; border-radius: 9px; transition: all .2s ease; }

    .sms-pulse { animation: sms-ping 2.2s ease-in-out infinite; }
    @keyframes sms-ping { 0%,100%{box-shadow:0 0 0 0 rgba(5,150,105,0.4)} 50%{box-shadow:0 0 0 14px rgba(5,150,105,0)} }

    .menu-btn { display: none; background: rgba(255,255,255,0.08); border: 1.5px solid rgba(255,255,255,0.18); color: #fff; border-radius: 10px; width: 40px; height: 40px; font-size: 18px; cursor: pointer; }
    .mobile-menu a { display: block; padding: 14px 24px; color: rgba(255,255,255,0.85); text-decoration: none; font-weight: 600; font-size: 15px; border-top: 1px solid rgba(255,255,255,0.06); }

    @media (max-width: 900px) {
      .nav-links { display: none !important; }
      .menu-btn { display: inline-flex; align-items: center; justify-content: center; }
      .nav-demo { display: none !important; }
      .hero-two-col, .solution-grid, .results-two-col, .about-two-col, .testprep-two-col, .parent-two-col { grid-template-columns: 1fr !important; }
      .stats-four { grid-template-columns: 1fr 1fr !important; }
      .modules-grid { grid-template-columns: 1fr 1fr !important; }
      .pricing-three { grid-template-columns: 1fr !important; }
      .parent-phone { order: 2; }
    }
    @media (max-width: 560px) {
      .hero-ctas { flex-direction: column !important; }
      .stats-four, .modules-grid, .exam-grid { grid-template-columns: 1fr !important; }
      .know-grid { grid-template-columns: 1fr !important; }
      .exam-tabs { grid-template-columns: 1fr 1fr !important; }
      .nav-login { display: none !important; }
    }
  `}</style>
  )
}
