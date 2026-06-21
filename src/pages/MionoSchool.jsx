import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// ─── THEME TOKENS ─────────────────────────────────────────────────────────────
const DARK = {
  bg: '#040807',
  surface: 'rgba(255,255,255,0.04)',
  border: 'rgba(255,255,255,0.08)',
  text: '#ffffff',
  textSub: 'rgba(255,255,255,0.6)',
  textMuted: 'rgba(255,255,255,0.35)',
  cardBg: 'rgba(255,255,255,0.035)',
  cardBorder: 'rgba(255,255,255,0.07)',
  divider: 'rgba(255,255,255,0.06)',
  sectionAlt: 'rgba(16,185,129,0.03)',
  inputBg: 'rgba(255,255,255,0.05)',
  inputBorder: 'rgba(255,255,255,0.1)',
  inputText: '#ffffff',
  inputPlaceholder: 'rgba(255,255,255,0.35)',
  navBg: 'rgba(4,8,7,0.6)',
  navBorder: 'rgba(16,185,129,0.12)',
  mobileBg: 'rgba(4,8,7,0.97)',
  navLinkColor: 'rgba(255,255,255,0.65)',
  footerBorder: 'rgba(255,255,255,0.06)',
  footerText: 'rgba(255,255,255,0.25)',
  footerTextSm: 'rgba(255,255,255,0.15)',
  heroBg: 'linear-gradient(to bottom, rgba(4,8,7,0.3) 0%, rgba(4,8,7,0.6) 100%)',
  mottoGrad: 'linear-gradient(90deg, #059669, #10b981, #059669)',
  mottoText: '#ffffff',
  headmasterSection: 'rgba(16,185,129,0.03)',
  campusSection: 'rgba(255,255,255,0.01)',
};

const LIGHT = {
  bg: '#f5f0e8',
  surface: 'rgba(0,0,0,0.03)',
  border: 'rgba(0,0,0,0.08)',
  text: '#1a1a1a',
  textSub: 'rgba(30,30,30,0.65)',
  textMuted: 'rgba(30,30,30,0.4)',
  cardBg: 'rgba(255,255,255,0.75)',
  cardBorder: 'rgba(0,0,0,0.08)',
  divider: 'rgba(0,0,0,0.08)',
  sectionAlt: 'rgba(16,185,129,0.05)',
  inputBg: 'rgba(0,0,0,0.04)',
  inputBorder: 'rgba(0,0,0,0.12)',
  inputText: '#1a1a1a',
  inputPlaceholder: 'rgba(30,30,30,0.4)',
  navBg: 'rgba(245,240,232,0.72)',
  navBorder: 'rgba(16,185,129,0.2)',
  mobileBg: 'rgba(245,240,232,0.98)',
  navLinkColor: 'rgba(30,30,30,0.65)',
  footerBorder: 'rgba(0,0,0,0.08)',
  footerText: 'rgba(30,30,30,0.4)',
  footerTextSm: 'rgba(30,30,30,0.25)',
  heroBg: 'linear-gradient(to bottom, rgba(245,240,232,0.15) 0%, rgba(245,240,232,0.45) 100%)',
  mottoGrad: 'linear-gradient(90deg, #059669, #10b981, #059669)',
  mottoText: '#ffffff',
  headmasterSection: 'rgba(16,185,129,0.06)',
  campusSection: 'rgba(0,0,0,0.02)',
};

// ─── GOOGLE FONTS + BASE STYLES ───────────────────────────────────────────────
const FontLink = ({ theme: t }) => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400&family=Inter:wght@300;400;500;600&family=Cinzel:wght@600;700&display=swap');
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body { background: ${t.bg}; color: ${t.text}; font-family: 'Inter', sans-serif; overflow-x: hidden; transition: background 0.4s, color 0.4s; }
    html { scroll-behavior: smooth; }
    .font-display { font-family: 'Cormorant Garamond', serif; }
    .font-cinzel  { font-family: 'Cinzel', serif; }

    .glass-nav {
      background: ${t.navBg};
      backdrop-filter: blur(28px) saturate(200%);
      -webkit-backdrop-filter: blur(28px) saturate(200%);
      border-bottom: 1px solid ${t.navBorder};
      box-shadow: 0 4px 40px rgba(0,0,0,0.18), inset 0 1px 0 rgba(255,255,255,0.08);
    }
    .glass-card {
      background: ${t.cardBg};
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      border: 1px solid ${t.cardBorder};
    }
    .glass-pill {
      background: rgba(16,185,129,0.12);
      backdrop-filter: blur(8px);
      border: 1px solid rgba(16,185,129,0.25);
    }
    .nav-link {
      font-family: 'Inter', sans-serif;
      font-size: 12px;
      font-weight: 500;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: ${t.navLinkColor};
      text-decoration: none;
      transition: color 0.2s;
      cursor: pointer;
    }
    .nav-link:hover, .nav-link.active { color: #10b981; }
    .section { scroll-margin-top: 80px; }
    @media (max-width: 768px) {
      .desktop-nav { display: none !important; }
      .desktop-cta { display: none !important; }
      .mobile-ham  { display: flex !important; }
    }
    @media (min-width: 769px) {
      .mobile-ham { display: none !important; }
    }
    @media (max-width: 640px) {
      .grid-2col { grid-template-columns: 1fr !important; }
      .mosaic-grid { grid-template-columns: 1fr 1fr !important; grid-template-rows: auto !important; }
      .mosaic-grid > div:first-child { grid-column: span 2 !important; grid-row: span 1 !important; }
    }
  `}</style>
);

// ─── SCROLL EXPAND HERO ────────────────────────────────────────────────────────
const ScrollExpandMedia = ({ mediaSrc, bgImageSrc, title, date, children, theme: t }) => {
  const [sp, setSp] = useState(0);
  const [show, setShow] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [touchY, setTouchY] = useState(0);
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    const check = () => setMobile(window.innerWidth < 768);
    check(); window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  useEffect(() => {
    const onWheel = (e) => {
      if (expanded && e.deltaY < 0 && window.scrollY <= 5) { setExpanded(false); e.preventDefault(); return; }
      if (!expanded) {
        e.preventDefault();
        const n = Math.min(Math.max(sp + e.deltaY * 0.0009, 0), 1);
        setSp(n);
        if (n >= 1) { setExpanded(true); setShow(true); }
        else if (n < 0.75) setShow(false);
      }
    };
    const onTS = (e) => setTouchY(e.touches[0].clientY);
    const onTM = (e) => {
      if (!touchY) return;
      const d = touchY - e.touches[0].clientY;
      if (expanded && d < -20 && window.scrollY <= 5) { setExpanded(false); e.preventDefault(); return; }
      if (!expanded) {
        e.preventDefault();
        const n = Math.min(Math.max(sp + d * (d < 0 ? 0.008 : 0.005), 0), 1);
        setSp(n);
        if (n >= 1) { setExpanded(true); setShow(true); }
        else if (n < 0.75) setShow(false);
        setTouchY(e.touches[0].clientY);
      }
    };
    const onScroll = () => { if (!expanded) window.scrollTo(0, 0); };
    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('scroll', onScroll);
    window.addEventListener('touchstart', onTS, { passive: false });
    window.addEventListener('touchmove', onTM, { passive: false });
    window.addEventListener('touchend', () => setTouchY(0));
    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('touchstart', onTS);
      window.removeEventListener('touchmove', onTM);
    };
  }, [sp, expanded, touchY]);

  const mw = 300 + sp * (mobile ? 650 : 1250);
  const mh = 400 + sp * (mobile ? 200 : 400);
  const tx = sp * (mobile ? 180 : 150);
  const words = title ? title.split(' ') : [];
  const half = Math.ceil(words.length / 2);
  const line1 = words.slice(0, half).join(' ');
  const line2 = words.slice(half).join(' ');

  return (
    <div style={{ overflowX: 'hidden' }}>
      <section style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center', minHeight: '100dvh' }}>
        <div style={{ position: 'relative', width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', minHeight: '100dvh' }}>
          {/* BG */}
          <motion.div style={{ position: 'absolute', inset: 0, zIndex: 0 }}
            initial={{ opacity: 0 }} animate={{ opacity: 1 - sp }} transition={{ duration: 0.1 }}>
            <img src={bgImageSrc} alt="" style={{ width: '100vw', height: '100vh', objectFit: 'cover', objectPosition: 'center' }} />
            <div style={{ position: 'absolute', inset: 0, background: t.heroBg }} />
          </motion.div>

          <div style={{ width: '100%', maxWidth: '1400px', margin: '0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative', zIndex: 10 }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', width: '100%', height: '100dvh', position: 'relative' }}>
              {/* Expanding image — full cover, no internal overlay */}
              <div style={{ position: 'absolute', zIndex: 0, top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: `${mw}px`, height: `${mh}px`, maxWidth: '95vw', maxHeight: '85vh', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 0 80px rgba(0,0,0,0.65)' }}>
                <img src={mediaSrc} alt="Miono" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center center', display: 'block' }} />
              </div>

              {/* Date pill */}
              {date && (
                <div style={{ position: 'relative', zIndex: 10, marginTop: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <p className="glass-pill" style={{ fontSize: '11px', letterSpacing: '0.25em', textTransform: 'uppercase', color: '#34d399', padding: '6px 18px', borderRadius: '999px', transform: `translateX(-${tx}vw)` }}>
                    {date}
                  </p>
                </div>
              )}

              {/* Scroll hint — minimal, no text */}
              <div style={{ position: 'relative', zIndex: 10, marginTop: '12px', display: 'flex', flexDirection: 'column', alignItems: 'center', transform: `translateX(${tx}vw)` }}>
                <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
                  style={{ width: '24px', height: '40px', border: '2px solid rgba(255,255,255,0.4)', borderRadius: '12px', display: 'flex', alignItems: 'flex-start', justifyContent: 'center', padding: '6px' }}>
                  <div style={{ width: '4px', height: '8px', background: 'rgba(255,255,255,0.6)', borderRadius: '2px' }} />
                </motion.div>
              </div>

              {/* Hero title */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', width: '100%', position: 'relative', zIndex: 10, gap: '2px' }}>
                <h1 className="font-display" style={{ fontSize: 'clamp(50px, 8.5vw, 116px)', fontWeight: 700, color: '#ffffff', lineHeight: 0.9, letterSpacing: '-0.02em', transform: `translateX(-${tx}vw)`, textShadow: '0 4px 40px rgba(0,0,0,0.6)' }}>{line1}</h1>
                <h1 className="font-display" style={{ fontSize: 'clamp(50px, 8.5vw, 116px)', fontWeight: 700, color: '#10b981', lineHeight: 0.9, letterSpacing: '-0.02em', transform: `translateX(${tx}vw)`, textShadow: '0 4px 40px rgba(16,185,129,0.35)' }}>{line2}</h1>
              </div>
            </div>

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: show ? 1 : 0 }} transition={{ duration: 0.9 }} style={{ width: '100%' }}>
              {children}
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

// ─── THEME TOGGLE ─────────────────────────────────────────────────────────────
const ThemeToggle = ({ dark, onToggle }) => (
  <button onClick={onToggle} title={dark ? 'Switch to Cream' : 'Switch to Dark'}
    style={{ background: dark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)', border: `1px solid ${dark ? 'rgba(255,255,255,0.14)' : 'rgba(0,0,0,0.14)'}`, borderRadius: '999px', padding: '7px 14px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '7px', transition: 'all 0.3s' }}>
    <span style={{ fontSize: '14px' }}>{dark ? '☀️' : '🌙'}</span>
    <span style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.08em', color: dark ? 'rgba(255,255,255,0.7)' : 'rgba(0,0,0,0.6)', fontFamily: 'Inter, sans-serif' }}>{dark ? 'CREAM' : 'DARK'}</span>
  </button>
);

// ─── NAV ──────────────────────────────────────────────────────────────────────
const NAV_LINKS = [
  { label: 'About', id: 'about' },
  { label: 'Academics', id: 'academics' },
  { label: 'Campus', id: 'campus' },
  { label: 'News', id: 'news' },
  { label: 'Contact', id: 'contact' },
];

const Nav = ({ scrolled, activeSection, dark, onThemeToggle, theme: t }) => {
  const [open, setOpen] = useState(false);
  const go = (id) => { document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); setOpen(false); };
  return (
    <nav className="glass-nav" style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100, transition: 'padding 0.4s' }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: scrolled ? '10px 28px' : '16px 28px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', transition: 'padding 0.4s' }}>

        {/* Logo + name */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '11px' }}>
          {/* Logo with mix-blend so white bg disappears on dark, visible on cream */}
          <div style={{ width: '44px', height: '44px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <img src="/MIONOLOGO.png" alt="Miono Logo"
              style={{ width: '44px', height: '44px', objectFit: 'contain', mixBlendMode: dark ? 'screen' : 'multiply', filter: dark ? 'brightness(1.8) drop-shadow(0 0 6px rgba(16,185,129,0.5))' : 'brightness(0.85) drop-shadow(0 0 4px rgba(16,185,129,0.3))' }} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span className="font-cinzel" style={{ fontSize: '15px', fontWeight: 700, letterSpacing: '0.12em', color: dark ? '#ffffff' : '#1a1a1a', lineHeight: 1, textTransform: 'uppercase' }}>
              Miono
            </span>
            <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '9px', letterSpacing: '0.22em', textTransform: 'uppercase', color: '#10b981', lineHeight: 1.4, fontWeight: 500 }}>
              Secondary School
            </span>
            <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '8px', letterSpacing: '0.15em', color: dark ? 'rgba(255,255,255,0.35)' : 'rgba(30,30,30,0.4)', lineHeight: 1.2, fontWeight: 400 }}>
              Under Tamisemi
            </span>
          </div>
        </div>

        {/* Desktop links */}
        <ul style={{ display: 'flex', gap: '32px', listStyle: 'none', alignItems: 'center' }} className="desktop-nav">
          {NAV_LINKS.map(l => (
            <li key={l.id}>
              <span className={`nav-link ${activeSection === l.id ? 'active' : ''}`} onClick={() => go(l.id)}>{l.label}</span>
            </li>
          ))}
        </ul>

        {/* Right side — single block, always visible */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <ThemeToggle dark={dark} onToggle={onThemeToggle} />
          {/* Apply Now — hidden on mobile */}
          <button onClick={() => go('contact')} className="desktop-cta"
            style={{ background: 'linear-gradient(135deg, #10b981, #059669)', color: '#fff', border: 'none', borderRadius: '999px', padding: '9px 20px', fontSize: '12px', fontWeight: 600, letterSpacing: '0.06em', fontFamily: 'Inter, sans-serif', cursor: 'pointer', boxShadow: '0 4px 16px rgba(16,185,129,0.35)', whiteSpace: 'nowrap' }}>
            Apply Now
          </button>
          {/* Hamburger — mobile only */}
          <button onClick={() => setOpen(!open)} className="mobile-ham"
            style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px', display: 'none', flexDirection: 'column', gap: '5px' }}>
            <span style={{ display: 'block', width: '22px', height: '2px', background: dark ? '#fff' : '#1a1a1a', borderRadius: '2px', transition: 'all 0.3s', transform: open ? 'rotate(45deg) translate(5px, 5px)' : 'none' }} />
            <span style={{ display: 'block', width: '22px', height: '2px', background: dark ? '#fff' : '#1a1a1a', borderRadius: '2px', transition: 'all 0.3s', opacity: open ? 0 : 1 }} />
            <span style={{ display: 'block', width: '22px', height: '2px', background: dark ? '#fff' : '#1a1a1a', borderRadius: '2px', transition: 'all 0.3s', transform: open ? 'rotate(-45deg) translate(5px, -5px)' : 'none' }} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            style={{ overflow: 'hidden', background: t.mobileBg, borderTop: `1px solid ${t.navBorder}` }}>
            <ul style={{ listStyle: 'none', padding: '20px 28px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {NAV_LINKS.map(l => (
                <li key={l.id}><span className="nav-link" onClick={() => go(l.id)}>{l.label}</span></li>
              ))}
              <li>
                <button onClick={() => go('contact')} style={{ background: '#10b981', color: '#fff', border: 'none', borderRadius: '999px', padding: '12px 28px', fontSize: '13px', fontWeight: 600, fontFamily: 'Inter', cursor: 'pointer' }}>Apply Now</button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

// ─── HELPERS ──────────────────────────────────────────────────────────────────
const SectionLabel = ({ text }) => (
  <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '11px', letterSpacing: '0.3em', textTransform: 'uppercase', color: '#10b981', marginBottom: '12px' }}>{text}</p>
);

const StatCard = ({ value, label, sub, t }) => (
  <div className="glass-card" style={{ borderRadius: '16px', padding: '28px 20px', textAlign: 'center' }}>
    <p className="font-display" style={{ fontSize: '46px', fontWeight: 700, color: '#10b981', lineHeight: 1 }}>{value}</p>
    <p style={{ fontFamily: 'Inter, sans-serif', color: t.text, fontWeight: 600, fontSize: '14px', marginTop: '8px' }}>{label}</p>
    {sub && <p style={{ color: t.textMuted, fontSize: '12px', marginTop: '4px' }}>{sub}</p>}
  </div>
);

const ComboCard = ({ combo, name, icon, desc, unis, t }) => (
  <div className="glass-card" style={{ borderRadius: '20px', padding: '32px', transition: 'border-color 0.3s, box-shadow 0.3s' }}
    onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(16,185,129,0.4)'; e.currentTarget.style.boxShadow = '0 8px 32px rgba(16,185,129,0.1)'; }}
    onMouseLeave={e => { e.currentTarget.style.borderColor = t.cardBorder; e.currentTarget.style.boxShadow = 'none'; }}>
    <div style={{ fontSize: '30px', marginBottom: '14px' }}>{icon}</div>
    <p style={{ fontFamily: 'Cinzel, serif', fontSize: '20px', fontWeight: 700, color: '#10b981', letterSpacing: '0.1em' }}>{combo}</p>
    <p style={{ color: t.text, fontWeight: 500, marginTop: '6px', fontSize: '14px' }}>{name}</p>
    <p style={{ color: t.textSub, fontSize: '13px', marginTop: '12px', lineHeight: 1.65 }}>{desc}</p>
    <div style={{ marginTop: '18px', display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
      {unis.map(u => <span key={u} className="glass-pill" style={{ fontSize: '11px', padding: '4px 12px', borderRadius: '999px', color: '#34d399' }}>{u}</span>)}
    </div>
  </div>
);

const GImg = ({ src, alt, style }) => (
  <div style={{ borderRadius: '14px', overflow: 'hidden', ...style }}>
    <img src={src} alt={alt} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center', display: 'block', transition: 'transform 0.5s' }}
      onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.04)'}
      onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'} />
  </div>
);

const NewsCard = ({ img, date, title, excerpt, t }) => (
  <div className="glass-card" style={{ borderRadius: '20px', overflow: 'hidden', transition: 'all 0.3s', cursor: 'pointer' }}
    onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(16,185,129,0.35)'; e.currentTarget.style.transform = 'translateY(-4px)'; }}
    onMouseLeave={e => { e.currentTarget.style.borderColor = t.cardBorder; e.currentTarget.style.transform = 'translateY(0)'; }}>
    <div style={{ height: '210px', overflow: 'hidden' }}>
      <img src={img} alt={title} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center', display: 'block', transition: 'transform 0.5s' }}
        onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.06)'}
        onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'} />
    </div>
    <div style={{ padding: '20px' }}>
      <p style={{ fontSize: '11px', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#10b981', marginBottom: '8px', fontFamily: 'Inter' }}>{date}</p>
      <h3 style={{ fontFamily: 'Inter', color: t.text, fontWeight: 600, fontSize: '15px', lineHeight: 1.4 }}>{title}</h3>
      <p style={{ color: t.textSub, fontSize: '13px', marginTop: '10px', lineHeight: 1.6 }}>{excerpt}</p>
      <p style={{ color: '#10b981', fontSize: '13px', marginTop: '14px', fontFamily: 'Inter' }}>Read more →</p>
    </div>
  </div>
);

const ContactForm = ({ t }) => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);
  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = () => { if (form.name && form.email && form.message) { setSent(true); setForm({ name: '', email: '', subject: '', message: '' }); } };
  const iStyle = { width: '100%', background: t.inputBg, border: `1px solid ${t.inputBorder}`, borderRadius: '12px', padding: '14px 18px', color: t.inputText, fontSize: '14px', fontFamily: 'Inter, sans-serif', outline: 'none', transition: 'border-color 0.2s' };
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {sent && <div style={{ background: 'rgba(16,185,129,0.15)', border: '1px solid rgba(16,185,129,0.3)', borderRadius: '12px', padding: '16px', color: '#059669', fontSize: '14px', textAlign: 'center', fontFamily: 'Inter' }}>✓ Message received! We'll be in touch soon.</div>}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }} className="grid-2col">
        <input name="name" placeholder="Full Name" value={form.name} onChange={handle} style={iStyle} onFocus={e => e.target.style.borderColor = '#10b981'} onBlur={e => e.target.style.borderColor = t.inputBorder} />
        <input name="email" type="email" placeholder="Email Address" value={form.email} onChange={handle} style={iStyle} onFocus={e => e.target.style.borderColor = '#10b981'} onBlur={e => e.target.style.borderColor = t.inputBorder} />
      </div>
      <input name="subject" placeholder="Subject" value={form.subject} onChange={handle} style={iStyle} onFocus={e => e.target.style.borderColor = '#10b981'} onBlur={e => e.target.style.borderColor = t.inputBorder} />
      <textarea name="message" placeholder="Your message..." value={form.message} onChange={handle} rows={5} style={{ ...iStyle, resize: 'vertical' }} onFocus={e => e.target.style.borderColor = '#10b981'} onBlur={e => e.target.style.borderColor = t.inputBorder} />
      <button onClick={submit} style={{ background: 'linear-gradient(135deg, #10b981, #059669)', color: '#fff', border: 'none', borderRadius: '12px', padding: '16px', fontSize: '14px', fontWeight: 600, fontFamily: 'Inter', letterSpacing: '0.05em', cursor: 'pointer', boxShadow: '0 8px 32px rgba(16,185,129,0.3)' }}>
        Send Message
      </button>
    </div>
  );
};

// ─── MAIN ─────────────────────────────────────────────────────────────────────
export default function MionoSchool() {
  const [dark, setDark] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const t = dark ? DARK : LIGHT;

  useEffect(() => {
    document.body.style.background = t.bg;
    document.body.style.color = t.text;
  }, [dark, t.bg, t.text]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);
      for (const id of ['about', 'academics', 'campus', 'news', 'contact']) {
        const el = document.getElementById(id);
        if (el) { const r = el.getBoundingClientRect(); if (r.top <= 120 && r.bottom >= 120) { setActiveSection(id); break; } }
      }
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const SP = { padding: '96px 24px' };
  const MW = { maxWidth: '1200px', margin: '0 auto' };
  const G3 = { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' };
  const G2 = { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '44px', alignItems: 'center' };
  const DIV = { width: '100%', height: '1px', background: t.divider };

  return (
    <div style={{ background: t.bg, minHeight: '100vh', transition: 'background 0.4s' }}>
      <FontLink theme={t} />
      <Nav scrolled={scrolled} activeSection={activeSection} dark={dark} onThemeToggle={() => setDark(d => !d)} theme={t} />

      <ScrollExpandMedia
        mediaSrc="/frontview.jpg"
        bgImageSrc="/outside.jpg"
        title="Miono Secondary School"
        date=" Bagamoyo · Pwani Region · Tanzania"
        theme={t}
      >
        {/* MOTTO */}
        <div style={{ background: t.mottoGrad, padding: '22px 24px', textAlign: 'center' }}>
          <p className="font-display" style={{ color: t.mottoText, fontSize: '22px', fontWeight: 600, letterSpacing: '0.14em' }}>
            "Knowledge · Discipline · Excellence"
          </p>
        </div>

        {/* TAMISEMI RECOGNITION */}
        <div style={{ background: dark ? 'rgba(16,185,129,0.06)' : 'rgba(16,185,129,0.08)', borderBottom: `1px solid ${t.divider}`, padding: '14px 24px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '18px' }}>🏛️</span>
          <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '13px', letterSpacing: '0.06em', color: t.textSub, textAlign: 'center' }}>
            Recognised & Registered under <strong style={{ color: t.text }}>TAMISEMI</strong> — President's Office, Regional Administration &amp; Local Government · Tanzania
          </p>
        </div>

        <div style={DIV} />

        {/* ABOUT */}
        <section id="about" className="section" style={SP}>
          <div style={MW}>
            <div style={G2}>
              <div>
                <SectionLabel text="Who We Are" t={t} />
                <h2 className="font-display" style={{ fontSize: 'clamp(34px, 5vw, 58px)', fontWeight: 700, color: t.text, lineHeight: 1.1, marginBottom: '24px' }}>
                  Shaping Tanzania's<br /><span style={{ color: '#10b981' }}>Next Generation</span>
                </h2>
                <p style={{ color: t.textSub, lineHeight: 1.85, fontSize: '15px', marginBottom: '16px' }}>
                  Miono Secondary School is a government co-educational boarding school in Miono Ward, Bagamoyo District, Chalinze — Pwani Region, Tanzania. Specialising in Advanced Level sciences, we offer a structured environment where students thrive academically and personally.
                </p>
                <p style={{ color: t.textSub, lineHeight: 1.85, fontSize: '15px', marginBottom: '28px' }}>
                  Our graduates earn placements at UDSM, Muhimbili University, ARDHI University, Bugando Medical Centre, SUA Morogoro, and beyond.
                </p>
                <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
                  <button onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                    style={{ background: '#10b981', color: '#fff', border: 'none', borderRadius: '999px', padding: '13px 30px', fontSize: '13px', fontWeight: 600, fontFamily: 'Inter', letterSpacing: '0.05em', cursor: 'pointer' }}>
                    Get in Touch
                  </button>
                  <button onClick={() => document.getElementById('academics')?.scrollIntoView({ behavior: 'smooth' })}
                    style={{ background: 'transparent', color: '#10b981', border: '1px solid rgba(16,185,129,0.45)', borderRadius: '999px', padding: '13px 30px', fontSize: '13px', fontWeight: 600, fontFamily: 'Inter', letterSpacing: '0.05em', cursor: 'pointer' }}>
                    Our Programmes
                  </button>
                </div>
              </div>
              <div style={{ borderRadius: '20px', overflow: 'hidden', height: '420px' }}>
                <img src="/adminbackview.jpg" alt="School administration" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center', display: 'block' }} />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))', gap: '18px', marginTop: '60px' }}>
              {[
                { value: '381+', label: 'Students', sub: 'Boys & Girls' },
                { value: '16', label: 'Teachers', sub: 'Qualified Staff' },
                { value: '3.42', label: 'A-Level GPA', sub: 'Average Score' },
                { value: '3', label: 'Science Combos', sub: 'PCM · PCB · CBG' },
                { value: 'S5145', label: 'Reg No.', sub: 'Ministry of Education' },
              ].map(s => <StatCard key={s.label} {...s} t={t} />)}
            </div>
          </div>
        </section>

        <div style={DIV} />

        {/* HEADMASTER */}
        <section style={{ ...SP, background: t.headmasterSection }}>
          <div style={MW}>
            <div style={{ textAlign: 'center', marginBottom: '48px' }}>
              <SectionLabel text="From the Headmaster" t={t} />
              <h2 className="font-display" style={{ fontSize: 'clamp(30px, 4vw, 50px)', fontWeight: 700, color: t.text }}>A Word of Welcome</h2>
            </div>
            <div style={{ ...G2, gap: '48px' }}>
              <div style={{ borderRadius: '20px', overflow: 'hidden', height: '340px', boxShadow: '0 20px 60px rgba(0,0,0,0.3)' }}>
                <video src="/headspeech.mp4" controls style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} poster="/adminbackview2.jpg" />
              </div>
              <div>
                <div style={{ width: '48px', height: '4px', background: '#10b981', borderRadius: '2px', marginBottom: '24px' }} />
                <p style={{ color: t.textSub, lineHeight: 1.9, fontSize: '15px', fontStyle: 'italic', marginBottom: '24px' }}>
                  "At Miono Secondary School, we nurture not just academic brilliance, but the whole person — with values, discipline, and the drive to serve Tanzania and the world."
                </p>
                <p style={{ fontFamily: 'Inter, sans-serif', color: '#10b981', fontWeight: 600, fontSize: '13px', letterSpacing: '0.08em' }}>THE HEADMASTER</p>
                <p style={{ color: t.textMuted, fontSize: '12px', marginTop: '4px', letterSpacing: '0.05em', fontFamily: 'Inter' }}>Miono Secondary School · Bagamoyo</p>
              </div>
            </div>
          </div>
        </section>

        <div style={DIV} />

        {/* ACADEMICS */}
        <section id="academics" className="section" style={SP}>
          <div style={MW}>
            <div style={{ textAlign: 'center', marginBottom: '52px' }}>
              <SectionLabel text="Programmes" t={t} />
              <h2 className="font-display" style={{ fontSize: 'clamp(30px, 4vw, 50px)', fontWeight: 700, color: t.text }}>
                Advanced Science <span style={{ color: '#10b981' }}>Combinations</span>
              </h2>
              <p style={{ color: t.textSub, maxWidth: '540px', margin: '14px auto 0', lineHeight: 1.75, fontSize: '15px' }}>
                Form Five and Six programmes in three rigorous science combinations, preparing students for Tanzania's top universities.
              </p>
            </div>
            <div style={G3}>
              <ComboCard t={t} combo="PCM" icon="⚗️" name="Physics · Chemistry · Mathematics" desc="The gateway to engineering and applied sciences. PCM students earn placements at UDSM Engineering and Technology." unis={['UDSM Engineering', 'MUST', 'DIT']} />
              <ComboCard t={t} combo="PCB" icon="🔬" name="Physics · Chemistry · Biology" desc="The foundation for medicine and health sciences. PCB graduates go on to Muhimbili University, Bugando, and KCMCo." unis={['Muhimbili', 'Bugando', 'KCMCo', 'ARDHI']} />
              <ComboCard t={t} combo="CBG" icon="🌿" name="Chemistry · Biology · Geography" desc="Life sciences combined with environmental geography. Perfect for agriculture and earth sciences critical to Tanzania's growth." unis={['SUA Morogoro', 'UDSM', 'ARU']} />
            </div>
            {/* Lab photos — natural height, full room visible, no crop */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginTop: '44px' }} className="grid-2col">
              <div style={{ borderRadius: '14px', overflow: 'hidden' }}>
                <img src="/lab1.jpg" alt="Science Laboratory" style={{ width: '100%', height: 'auto', display: 'block', objectFit: 'contain' }} />
              </div>
              <div style={{ borderRadius: '14px', overflow: 'hidden' }}>
                <img src="/lab2.jpg" alt="Chemistry Laboratory" style={{ width: '100%', height: 'auto', display: 'block', objectFit: 'contain' }} />
              </div>
            </div>
          </div>
        </section>

        <div style={DIV} />

        {/* CAMPUS */}
        <section id="campus" className="section" style={{ ...SP, background: t.campusSection }}>
          <div style={MW}>
            <div style={{ textAlign: 'center', marginBottom: '52px' }}>
              <SectionLabel text="Campus Life" t={t} />
              <h2 className="font-display" style={{ fontSize: 'clamp(30px, 4vw, 50px)', fontWeight: 700, color: t.text }}>
                Life at <span style={{ color: '#10b981' }}>Miono</span>
              </h2>
            </div>

            {/* Mosaic — bigger row height so images are fully seen */}
            <div className="mosaic-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gridTemplateRows: 'repeat(2, 240px)', gap: '12px', marginBottom: '12px' }}>
              <GImg src="/adminbackview3.jpg" alt="Campus view" style={{ gridColumn: 'span 2', gridRow: 'span 2', height: '100%' }} />
              <GImg src="/outclass.jpg" alt="Outdoor classroom" style={{ height: '100%' }} />
              <GImg src="/parade.jpg" alt="School parade" style={{ height: '100%' }} />
              <GImg src="/bkcourt.jpg" alt="Basketball court" style={{ height: '100%' }} />
              <GImg src="/netcourt.jpg" alt="Netball court" style={{ height: '100%' }} />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '12px' }} className="grid-2col">
              <GImg src="/farm1.jpg" alt="School farm" style={{ height: '220px' }} />
              <GImg src="/sickarea.jpg" alt="Medical facility" style={{ height: '220px' }} />
            </div>

            <div style={{ borderRadius: '20px', overflow: 'hidden', marginTop: '12px', boxShadow: '0 20px 60px rgba(0,0,0,0.3)' }}>
              <video src="/groupvid1.mp4" controls autoPlay muted loop playsInline style={{ width: '100%', maxHeight: '480px', objectFit: 'cover', display: 'block' }} />
            </div>
            <div style={{ borderRadius: '20px', overflow: 'hidden', marginTop: '12px', boxShadow: '0 20px 60px rgba(0,0,0,0.3)' }}>
              <video src="/pitch.mp4" controls style={{ width: '100%', maxHeight: '380px', objectFit: 'cover', display: 'block' }} />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '18px', marginTop: '44px' }}>
              {[
                { icon: '🏫', title: 'Modern Classrooms', desc: 'Spacious indoor and shaded outdoor learning spaces' },
                { icon: '🔬', title: 'Science Labs', desc: 'Fully equipped Physics, Chemistry & Biology laboratories' },
                { icon: '⚽', title: 'Sports Facilities', desc: 'Football pitch, basketball court, netball court' },
                { icon: '🌾', title: 'School Farm', desc: 'Practical agriculture and hands-on environmental learning' },
                { icon: '🏥', title: 'Medical Bay', desc: 'On-site health facility for student wellbeing' },
                { icon: '🛏️', title: 'Boarding House', desc: 'Safe, comfortable student dormitories' },
              ].map(item => (
                <div key={item.title} className="glass-card" style={{ borderRadius: '16px', padding: '24px' }}>
                  <div style={{ fontSize: '26px', marginBottom: '10px' }}>{item.icon}</div>
                  <p style={{ fontFamily: 'Inter, sans-serif', color: t.text, fontWeight: 600, fontSize: '14px', marginBottom: '6px' }}>{item.title}</p>
                  <p style={{ color: t.textSub, fontSize: '13px', lineHeight: 1.55 }}>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <div style={DIV} />

        {/* NEWS */}
        <section id="news" className="section" style={SP}>
          <div style={MW}>
            <div style={{ textAlign: 'center', marginBottom: '52px' }}>
              <SectionLabel text="Latest" t={t} />
              <h2 className="font-display" style={{ fontSize: 'clamp(30px, 4vw, 50px)', fontWeight: 700, color: t.text }}>School News</h2>
            </div>
            <div style={G3}>
              <NewsCard t={t} img="/parade.jpg" date="June 2025" title="ACSEE 2025: Miono Students Excel Across All Science Combinations" excerpt="Our Form Six leavers recorded impressive results in PCM, PCB and CBG — with multiple students earning Division One passes." />
              <NewsCard t={t} img="/lab1.jpg" date="May 2025" title="New Science Lab Equipment Installed and Commissioned" excerpt="The Ministry of Education provided modern apparatus for Physics and Chemistry practicals, greatly enhancing student learning." />
              <NewsCard t={t} img="/bkcourt.jpg" date="April 2025" title="Inter-House Sports Day 2025 Celebrates Student Excellence" excerpt="Students competed across football, basketball, and netball at the annual inter-house sports competition on our courts." />
            </div>
          </div>
        </section>

        <div style={DIV} />

        {/* CONTACT */}
        <section id="contact" className="section" style={SP}>
          <div style={MW}>
            <div style={{ textAlign: 'center', marginBottom: '52px' }}>
              <SectionLabel text="Join Us" t={t} />
              <h2 className="font-display" style={{ fontSize: 'clamp(30px, 4vw, 50px)', fontWeight: 700, color: t.text }}>
                Get in <span style={{ color: '#10b981' }}>Touch</span>
              </h2>
              <p style={{ color: t.textSub, maxWidth: '480px', margin: '14px auto 0', lineHeight: 1.75, fontSize: '15px' }}>
                For admissions, enquiries, or partnerships — we'd love to hear from you.
              </p>
            </div>
            <div style={G2}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
                {[
                  { icon: '📍', label: 'Location', value: 'Miono Ward, Bagamoyo District, Chalinze\nPwani Region, Tanzania' },
                  { icon: '📮', label: 'Postal Address', value: 'P.O. Box 26, Chalinze' },
                  { icon: '🏛️', label: 'School Registration', value: 'Reg. No. S5145 · Ministry of Education, Science and Technology' },
                  { icon: '🏢', label: 'Under', value: 'TAMISEMI — President\'s Office, Regional Administration & Local Government' },
                  { icon: '🕘', label: 'Office Hours', value: 'Monday – Friday: 8:00 AM – 4:00 PM\nSaturday: 9:00 AM – 12:00 PM' },
                ].map(item => (
                  <div key={item.label} style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                    <div style={{ width: '42px', height: '42px', borderRadius: '12px', background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px', flexShrink: 0 }}>{item.icon}</div>
                    <div>
                      <p style={{ fontFamily: 'Inter', color: '#10b981', fontSize: '11px', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '4px' }}>{item.label}</p>
                      <p style={{ color: t.textSub, fontSize: '14px', lineHeight: 1.65, whiteSpace: 'pre-line', fontFamily: 'Inter' }}>{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="glass-card" style={{ borderRadius: '24px', padding: '36px' }}>
                <h3 style={{ fontFamily: 'Inter', color: t.text, fontWeight: 700, fontSize: '19px', marginBottom: '6px' }}>Send Us a Message</h3>
                <p style={{ color: t.textMuted, fontSize: '13px', marginBottom: '26px', fontFamily: 'Inter' }}>For admissions, enquiries, or partnerships</p>
                <ContactForm t={t} />
              </div>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer style={{ borderTop: `1px solid ${t.footerBorder}`, padding: '44px 24px', background: dark ? 'rgba(0,0,0,0.2)' : 'rgba(0,0,0,0.04)' }}>
          <div style={{ ...MW, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '18px', textAlign: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <img src="/MIONOLOGO.png" alt="Miono Logo"
                style={{ height: '40px', objectFit: 'contain', mixBlendMode: dark ? 'screen' : 'multiply', filter: dark ? 'brightness(1.6) drop-shadow(0 0 6px rgba(16,185,129,0.3))' : 'brightness(0.85)' }} />
              <div style={{ textAlign: 'left' }}>
                <p className="font-cinzel" style={{ color: t.text, fontWeight: 700, fontSize: '14px', letterSpacing: '0.1em' }}>Miono Secondary School</p>
                <p style={{ color: t.textMuted, fontSize: '11px', letterSpacing: '0.1em', fontFamily: 'Inter' }}>Bagamoyo District · Pwani Region · Tanzania</p>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', justifyContent: 'center' }}>
              <span style={{ fontSize: '14px' }}>🏛️</span>
              <p style={{ color: t.footerText, fontSize: '12px', fontFamily: 'Inter' }}>
                Registered under <strong style={{ color: t.textSub }}>TAMISEMI</strong> · President's Office, Regional Administration & Local Government
              </p>
            </div>
            <p style={{ color: t.footerText, fontSize: '12px', fontFamily: 'Inter' }}>Reg. No. S5145 · Government Co-educational Boarding School · P.O. Box 26, Chalinze</p>
            <p style={{ color: t.footerTextSm, fontSize: '11px', fontFamily: 'Inter' }}>© {new Date().getFullYear()} Miono Secondary School. All rights reserved.</p>
          </div>
        </footer>

      </ScrollExpandMedia>
    </div>
  );
}
