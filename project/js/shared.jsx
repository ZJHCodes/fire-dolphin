// shared.jsx — Header, Footer, Buttons, ThemeToggle, StickyCTA, Tweaks, FAQ

/* ===== THEME ===== */
const THEME_KEY = 'fd-theme';
function getInitialTheme() {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch(_) {}
  if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) return 'light';
  return 'dark';
}
function applyTheme(t) {
  if (t === 'light') document.documentElement.setAttribute('data-theme', 'light');
  else document.documentElement.removeAttribute('data-theme');
  try { localStorage.setItem(THEME_KEY, t); } catch(_) {}
}
// Apply immediately so first paint is correct
applyTheme(getInitialTheme());

function useTheme() {
  const [theme, setTheme] = React.useState(getInitialTheme());
  React.useEffect(() => { applyTheme(theme); }, [theme]);
  return [theme, setTheme];
}

function ThemeToggle({ theme, setTheme }) {
  return (
    <button className="fd-theme-toggle" aria-label="Toggle theme" title="Toggle theme"
      onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
      {theme === 'light' ? (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>
      ) : (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>
      )}
    </button>
  );
}

/* ===== BUTTONS ===== */
function ArrowIcon() {
  return <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M3 7h8M7.5 3.5L11 7l-3.5 3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>;
}

function MagneticButton({ label, onClick, variant = 'primary', small = false, large = false, href, type }) {
  const ref = React.useRef(null);
  const reduced = React.useRef(false);
  React.useEffect(() => {
    reduced.current = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);
  const onMove = (e) => {
    if (reduced.current) return;
    const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect();
    const mx = e.clientX - (r.left + r.width / 2);
    const my = e.clientY - (r.top + r.height / 2);
    el.style.transform = `translate(${mx * 0.18}px, ${my * 0.25}px)`;
  };
  const onLeave = () => { if (ref.current) ref.current.style.transform = ''; };
  const cls = 'fd-btn fd-btn--' + variant + (small ? ' fd-btn--sm' : '') + (large ? ' fd-btn--lg' : '');
  if (href) {
    return (
      <a ref={ref} className={cls} onMouseMove={onMove} onMouseLeave={onLeave} href={href}>
        <span>{label}</span><ArrowIcon />
      </a>
    );
  }
  return (
    <button ref={ref} type={type || 'button'} className={cls} onMouseMove={onMove} onMouseLeave={onLeave} onClick={onClick}>
      <span>{label}</span><ArrowIcon />
    </button>
  );
}

/* ===== HEADER ===== */
function Header({ active, theme, setTheme }) {
  const items = [
    { label: 'Work', href: 'work.html' },
    { label: 'Services', href: 'services.html' },
    { label: 'About', href: 'about.html' },
    { label: 'Contact', href: 'contact.html' },
  ];
  return (
    <header className="fd-header">
      <div className="fd-nav">
        <a className="fd-brand" href="index.html">
          <img src="assets/logo-mark.svg" alt="" width="22" height="22" />
          <span>Fire<b>Dolphin</b></span>
        </a>
        <nav className="fd-links" aria-label="Primary">
          {items.map(i => (
            <a key={i.label} className={'fd-link' + (active === i.label ? ' is-active' : '')} href={i.href}>
              {i.label}<span className="fd-link-dot" />
            </a>
          ))}
        </nav>
        <div className="fd-nav-right">
          <ThemeToggle theme={theme} setTheme={setTheme} />
          <MagneticButton label="Book a call" small href="contact.html" />
        </div>
      </div>
    </header>
  );
}

/* ===== FOOTER ===== */
function Footer() {
  return (
    <footer className="fd-footer">
      <div className="fd-footer-top">
        <div className="fd-footer-brand">
          <img src="assets/logo-mark.svg" alt="" width="28" height="28" />
          <div>
            <div className="fd-footer-name">Fire<b>Dolphin</b></div>
            <div className="fd-footer-tag">Web design & hosting · est. 2026</div>
          </div>
        </div>
        <div className="fd-footer-cols">
          <div className="fd-footer-col">
            <div className="fd-footer-head">Studio</div>
            <a href="work.html">Work</a>
            <a href="services.html">Services</a>
            <a href="about.html">About</a>
          </div>
          <div className="fd-footer-col">
            <div className="fd-footer-head">Contact</div>
            <a href="contact.html">Book a call</a>
            <a href="mailto:hello@firedolph.in">hello@firedolph.in</a>
            <a href="#">Lisbon / NYC</a>
          </div>
          <div className="fd-footer-col">
            <div className="fd-footer-head">Resources</div>
            <a href="llms.txt">llms.txt</a>
            <a href="sitemap.xml">Sitemap</a>
            <a href="#">Privacy</a>
          </div>
        </div>
      </div>
      <div className="fd-footer-bot">
        <span>© 2026 Fire Dolphin Studio</span>
        <span>Booking Q3 2026 · 4 slots open</span>
        <span>Built with care in Lisbon</span>
      </div>
    </footer>
  );
}

/* ===== STICKY CTA BAR ===== */
function StickyCTA() {
  const [visible, setVisible] = React.useState(false);
  React.useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 800);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <div className={'fd-sticky-cta' + (visible ? ' is-visible' : '')} aria-hidden={!visible}>
      <span className="fd-sticky-cta-text"><span className="fd-live-dot" /><b>Booking Q3 2026</b> · 4 slots</span>
      <MagneticButton label="Book a call" small href="contact.html" />
    </div>
  );
}

/* ===== FAQ ===== */
function FAQ({ items }) {
  const [open, setOpen] = React.useState(0);
  return (
    <div className="fd-faq" itemScope itemType="https://schema.org/FAQPage">
      {items.map((it, i) => (
        <div key={i} className={'fd-faq-item' + (open === i ? ' is-open' : '')}
             itemScope itemProp="mainEntity" itemType="https://schema.org/Question">
          <button className="fd-faq-q" onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
            <span itemProp="name">{it.q}</span>
            <span className="fd-faq-toggle">+</span>
          </button>
          <div className="fd-faq-a" itemScope itemProp="acceptedAnswer" itemType="https://schema.org/Answer">
            <div className="fd-faq-a-inner" itemProp="text">{it.a}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ===== TWEAKS PANEL ===== */
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "heroLayout": "default",
  "heroHeadline": "Websites that burn slow.",
  "fontPair": "space-grotesk"
}/*EDITMODE-END*/;

function useTweaks() {
  const [tweaks, setTweaks] = React.useState(TWEAK_DEFAULTS);
  const [editMode, setEditMode] = React.useState(false);
  React.useEffect(() => {
    const onMsg = (e) => {
      if (!e.data) return;
      if (e.data.type === '__activate_edit_mode') setEditMode(true);
      if (e.data.type === '__deactivate_edit_mode') setEditMode(false);
    };
    window.addEventListener('message', onMsg);
    window.parent.postMessage({ type: '__edit_mode_available' }, '*');
    return () => window.removeEventListener('message', onMsg);
  }, []);
  const update = (key, val) => {
    setTweaks(prev => {
      const next = { ...prev, [key]: val };
      window.parent.postMessage({ type: '__edit_mode_set_keys', edits: { [key]: val } }, '*');
      return next;
    });
  };
  // Apply font pair globally
  React.useEffect(() => {
    const fp = tweaks.fontPair;
    const map = {
      'space-grotesk': { display: "'Space Grotesk', sans-serif", body: "'Space Grotesk', sans-serif" },
      'fraunces-inter': { display: "'Fraunces', 'Space Grotesk', serif", body: "'Inter', sans-serif" },
      'ibm-plex':       { display: "'IBM Plex Sans', sans-serif", body: "'IBM Plex Sans', sans-serif" },
      'editorial':      { display: "'Instrument Serif', Georgia, serif", body: "'Space Grotesk', sans-serif" },
    };
    const f = map[fp] || map['space-grotesk'];
    document.documentElement.style.setProperty('--font-display', f.display);
    document.documentElement.style.setProperty('--font-body', f.body);
  }, [tweaks.fontPair]);
  return { tweaks, update, editMode };
}

function TweaksPanel({ tweaks, update, editMode, theme, setTheme }) {
  if (!editMode) return null;
  const Opt = ({ active, onClick, children }) => (
    <button className={'fd-tweaks-opt' + (active ? ' is-active' : '')} onClick={onClick}>{children}</button>
  );
  return (
    <aside className="fd-tweaks" role="dialog" aria-label="Tweaks">
      <div className="fd-tweaks-head">
        <span>— Tweaks</span>
        <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--fg4)' }}>v1</span>
      </div>
      <div className="fd-tweaks-group">
        <div className="fd-tweaks-label">Theme</div>
        <div className="fd-tweaks-opts">
          <Opt active={theme === 'dark'} onClick={() => setTheme('dark')}>Dark</Opt>
          <Opt active={theme === 'light'} onClick={() => setTheme('light')}>Light</Opt>
        </div>
      </div>
      <div className="fd-tweaks-group">
        <div className="fd-tweaks-label">Hero layout</div>
        <div className="fd-tweaks-opts">
          <Opt active={tweaks.heroLayout === 'default'} onClick={() => update('heroLayout', 'default')}>Default</Opt>
          <Opt active={tweaks.heroLayout === 'centered'} onClick={() => update('heroLayout', 'centered')}>Centered</Opt>
          <Opt active={tweaks.heroLayout === 'split'} onClick={() => update('heroLayout', 'split')}>Split</Opt>
          <Opt active={tweaks.heroLayout === 'asym'} onClick={() => update('heroLayout', 'asym')}>Asymmetric</Opt>
        </div>
      </div>
      <div className="fd-tweaks-group">
        <div className="fd-tweaks-label">Hero headline</div>
        <input className="fd-tweaks-input" value={tweaks.heroHeadline} onChange={e => update('heroHeadline', e.target.value)} />
      </div>
      <div className="fd-tweaks-group">
        <div className="fd-tweaks-label">Font pair</div>
        <div className="fd-tweaks-opts">
          <Opt active={tweaks.fontPair === 'space-grotesk'} onClick={() => update('fontPair', 'space-grotesk')}>Space Grotesk</Opt>
          <Opt active={tweaks.fontPair === 'fraunces-inter'} onClick={() => update('fontPair', 'fraunces-inter')}>Fraunces + Inter</Opt>
          <Opt active={tweaks.fontPair === 'ibm-plex'} onClick={() => update('fontPair', 'ibm-plex')}>IBM Plex</Opt>
          <Opt active={tweaks.fontPair === 'editorial'} onClick={() => update('fontPair', 'editorial')}>Editorial serif</Opt>
        </div>
      </div>
    </aside>
  );
}

/* ===== MARQUEE ===== */
const CLIENTS = ['Magma Studios','Tidepool','Ember Brewing','Northlight Pods','Coastline Capital','Flint Records','Atlas Bikes','Sablefish','Undercurrent','Warmwave'];
function Marquee() {
  const items = [...CLIENTS, ...CLIENTS];
  return (
    <div className="fd-marquee">
      <div className="fd-marquee-track">
        {items.map((c, i) => (
          <div key={i} className="fd-marquee-item"><span className="fd-dot" />{c}</div>
        ))}
      </div>
    </div>
  );
}

Object.assign(window, {
  Header, Footer, StickyCTA, FAQ, Marquee,
  MagneticButton, ArrowIcon, ThemeToggle,
  useTheme, useTweaks, TweaksPanel,
});
