// home.jsx — Hero, CaseGrid, Services preview, Pricing, FAQ, Testimonial, Contact CTA

/* ===== HERO ===== */
function Hero({ tweaks }) {
  const wrapRef = React.useRef(null);

  const layout = tweaks.heroLayout || 'default';
  const headline = tweaks.heroHeadline || 'Websites that burn slow.';
  // Split headline: last word gets accent
  const words = headline.trim().split(' ');
  const last = words.pop();
  const rest = words.join(' ');

  const HeroText = (
    <>
      <div className="fd-eyebrow">— Independent studio · EST 2026</div>
      <h1 className="fd-display">
        {rest} <span className="fd-accent">{last.replace(/[.!?]$/, '')}</span><span className="fd-accent">{(last.match(/[.!?]$/) || [''])[0]}</span>
      </h1>
      <p className="fd-lead">
        We design and build marketing sites that load fast, convert well, and still look the part in two years.
        Two-person studio. No templates. No stock. One project at a time.
      </p>
      <div className="fd-hero-ctas">
        <MagneticButton label="Book a call" variant="primary" href="contact.html" large />
        <MagneticButton label="See the work" variant="ghost" href="work.html" />
      </div>
      <div className="fd-hero-meta">
        <span className="fd-live-dot" />
        <span>Booking Q3 2026</span>
        <span className="fd-dot" />
        <span>4 slots open</span>
        <span className="fd-dot" />
        <span>From $12k · 4–8 weeks</span>
      </div>
    </>
  );

  return (
    <section className="fd-hero" ref={wrapRef} data-screen-label="Hero">
      <div className="fd-hero-bg" />
      <div className={'fd-hero-inner is-' + layout}>
        {layout === 'split' ? (
          <>
            <div className="fd-hero-side">{HeroText}</div>
            <div className="fd-hero-side" style={{ alignItems: 'stretch' }}>
              <HeroVisual />
            </div>
          </>
        ) : layout === 'asym' ? (
          <>
            {HeroText}
            <div className="fd-hero-meta-row">
              <div className="fd-hero-meta-cell"><span className="fd-hero-meta-label">— Next available</span><span className="fd-hero-meta-val">Q3 2026</span></div>
              <div className="fd-hero-meta-cell"><span className="fd-hero-meta-label">— Typical build</span><span className="fd-hero-meta-val">4–8 weeks</span></div>
              <div className="fd-hero-meta-cell"><span className="fd-hero-meta-label">— Starting at</span><span className="fd-hero-meta-val">$12,000</span></div>
            </div>
          </>
        ) : HeroText}
      </div>
    </section>
  );
}

function HeroVisual() {
  return (
    <div style={{
      position: 'relative', aspectRatio: '4/5', borderRadius: 16, overflow: 'hidden',
      border: '1px solid var(--border)', background: 'var(--bg-elevated)',
      boxShadow: '0 40px 100px -30px rgba(0,0,0,.6), 0 0 80px -20px rgba(255,107,53,.35)',
    }}>
      <div style={{ position: 'absolute', inset: 0,
        background: 'radial-gradient(60% 80% at 50% 100%, rgba(255,107,53,.6), transparent 60%), radial-gradient(50% 60% at 80% 30%, rgba(255,209,102,.5), transparent 60%), linear-gradient(180deg, #0a1628, #07111f)',
      }} />
      <div style={{ position: 'absolute', inset: 0, background: 'url(assets/noise.svg)', opacity: .3, mixBlendMode: 'overlay' }} />
      <div style={{ position: 'absolute', top: 24, left: 24, fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '.16em', color: '#ffd166' }}>— NOW BURNING · 001</div>
      <div style={{ position: 'absolute', bottom: 28, left: 28, right: 28, color: '#f7f3ec', fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 500, letterSpacing: '-.02em', lineHeight: 1.1 }}>
        A studio of two. Every pixel hand-placed.
      </div>
    </div>
  );
}

/* ===== CASE GRID ===== */
const CASES = [
  { num: '007', name: 'Magma Studios', desc: 'Full marketing rebuild — hero parallax, scroll-linked case grid, bespoke type lockups.', meta: ['2026', '6 weeks', 'Next.js'], featured: true, slug: 'magma' },
  { num: '006', name: 'Tidepool Docs',  desc: 'Technical documentation with a playful voice. Custom MDX components, living color system.',   meta: ['2025', '4 weeks', 'Astro'], slug: 'tidepool' },
  { num: '005', name: 'Ember Brewing',  desc: 'Brand refresh and e-commerce storefront. Custom product configurator with 18 real SKUs.',     meta: ['2025', '8 weeks', 'Shopify'], slug: 'ember' },
  { num: '004', name: 'Northlight Pods',desc: 'Image-forward site for a podcast network. Transcript-searchable across 140 episodes.',  meta: ['2025', '5 weeks', 'Next.js'], slug: 'northlight' },
];

function CaseCard({ item }) {
  const [hover, setHover] = React.useState(false);
  return (
    <a className={'fd-case' + (item.featured ? ' fd-case--feat' : '')} href={`work.html#${item.slug}`}
       onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
      <div className="fd-case-media">
        <div className="fd-case-bg" />
        <div className="fd-case-num">{item.num}</div>
        <div className="fd-case-peek" style={{ opacity: hover ? 1 : 0 }}>
          <div className="fd-case-peek-dot" /> View case
        </div>
      </div>
      <div className="fd-case-body">
        <h3 className="fd-case-title">{item.name}</h3>
        <p className="fd-case-desc">{item.desc}</p>
        <div className="fd-case-meta">
          {item.meta.map((m, i) => (
            <React.Fragment key={i}>
              <span>{m}</span>
              {i < item.meta.length - 1 && <span className="fd-dot" />}
            </React.Fragment>
          ))}
        </div>
      </div>
    </a>
  );
}

function CaseGrid() {
  return (
    <section className="fd-section" id="work" data-screen-label="Work preview">
      <header className="fd-section-head">
        <div className="fd-eyebrow">— Selected work · 2024–2026</div>
        <h2 className="fd-h2">Small catalogue. <span className="fd-accent-soft">Deep attention.</span></h2>
      </header>
      <div className="fd-case-grid">
        {CASES.map(c => <CaseCard key={c.num} item={c} />)}
      </div>
      <div style={{ marginTop: 40 }}>
        <MagneticButton label="See all work" variant="ghost" href="work.html" />
      </div>
    </section>
  );
}

/* ===== SERVICES PREVIEW ===== */
const SERVICES = [
  { num: '01', title: 'Websites',  blurb: 'Marketing sites, landing pages, documentation. Bespoke design and custom code. From $12k, 4–8 weeks.' },
  { num: '02', title: 'Hosting',   blurb: 'Managed hosting on Cloudflare + edge CDN. 99.99% uptime, sub-200ms TTFB globally, zero ops from you. From $49/month.' },
];

function ServiceRow({ item }) {
  const [hover, setHover] = React.useState(false);
  return (
    <a className="fd-svc" href="services.html" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
      <div className="fd-svc-num">{item.num}</div>
      <div className="fd-svc-body">
        <h3 className="fd-svc-title">
          <span>{item.title}</span>
          <span className="fd-svc-underline" style={{ transform: hover ? 'scaleX(1)' : 'scaleX(0)' }} />
        </h3>
        <p className="fd-svc-blurb">{item.blurb}</p>
      </div>
      <div className="fd-svc-arrow" style={{ transform: hover ? 'translateX(0)' : 'translateX(-8px)', opacity: hover ? 1 : 0 }}>→</div>
    </a>
  );
}

function ServicesPreview() {
  return (
    <section className="fd-section" id="services" data-screen-label="Services preview">
      <header className="fd-section-head">
        <div className="fd-eyebrow">— What we do</div>
        <h2 className="fd-h2">Two things. <span className="fd-accent-soft">Done properly.</span></h2>
      </header>
      <div className="fd-svc-list">
        {SERVICES.map(s => <ServiceRow key={s.num} item={s} />)}
      </div>
    </section>
  );
}

/* ===== PRICING ===== */
const PLANS = [
  { name: 'Landing', amt: '$12k', sub: 'One page · 3 weeks', desc: 'A single high-intent page. Bespoke design, fast deploy, analytics wired in.', feats: ['Discovery + wireframes','Bespoke design & build','Launch in 3 weeks','30-day polish window','Analytics & SEO basics'] },
  { name: 'Site', amt: '$28k', sub: 'Full site · 6 weeks', desc: 'Home, work, services, about, contact. Plus a simple CMS so you can post without us.', feats: ['Everything in Landing','Up to 8 pages','Lightweight CMS','Structured data + AEO','Performance budget','60-day polish window'], featured: true, tag: 'Most picked' },
  { name: 'Hosting', amt: '$49/mo', sub: 'Edge hosting', desc: 'Managed Cloudflare deploys, global CDN, daily backups, and a human to email when something breaks.', feats: ['Managed deploys','Global edge CDN','99.99% uptime SLA','Daily backups','48h response on changes'] },
];

function Pricing() {
  return (
    <section className="fd-section" id="pricing" data-screen-label="Pricing">
      <header className="fd-section-head">
        <div className="fd-eyebrow">— Pricing</div>
        <h2 className="fd-h2">Plain numbers. <span className="fd-accent-soft">No sales calls to find out.</span></h2>
        <p className="fd-lead" style={{ color: 'var(--fg3)' }}>Fixed scope, fixed price. If the work grows, we quote the delta before we touch it. That's it.</p>
      </header>
      <div className="fd-pricing-grid">
        {PLANS.map(p => (
          <div key={p.name} className={'fd-price-card' + (p.featured ? ' fd-price-card--feat' : '')}>
            {p.tag && <span className="fd-price-tag">{p.tag}</span>}
            <h3 className="fd-price-name">{p.name}</h3>
            <div className="fd-price-amt">{p.amt}<small>{p.sub}</small></div>
            <p className="fd-price-desc">{p.desc}</p>
            <ul className="fd-price-list">{p.feats.map((f,i) => <li key={i}>{f}</li>)}</ul>
            <div style={{ marginTop: 'auto', paddingTop: 8 }}>
              <MagneticButton label={p.featured ? 'Book a call' : 'Start here'} variant={p.featured ? 'primary' : 'ghost'} small href="contact.html" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ===== FAQ (Home) ===== */
const HOME_FAQ = [
  { q: 'What does a Fire Dolphin website cost?', a: 'Landing pages start at $12,000 (3 weeks). Full marketing sites start at $28,000 (6 weeks). Hosting is $49/month. Every engagement is fixed-scope and fixed-price — if the work grows, we quote the delta before we touch it.' },
  { q: 'How long does a project take?', a: 'A landing page is 3 weeks end-to-end. A full site is 6 weeks. We start the week after a signed SOW, and we only run one project at a time — so the timeline is ours to keep.' },
  { q: 'Do you work with pre-seed and seed stage startups?', a: 'Yes. Most of our work is with founders who need a site that does not look like everybody else\'s Framer template. We are comfortable on Next.js, Astro, and plain HTML.' },
  { q: 'Do you use templates or AI-generated design?', a: 'No. Every site is designed and built from a blank canvas against your brand. We use AI as a drafting tool for copy and code, never for final design.' },
  { q: 'Who owns the work?', a: 'You do. Full transfer of copyright and code on final payment. We keep a case study right, which we will ask you about before publishing.' },
  { q: 'Where are you based?', a: 'Fire Dolphin is a two-person studio with a desk in Lisbon and another in New York. We work with clients in every timezone and do most of it asynchronously.' },
];

function HomeFAQ() {
  return (
    <section className="fd-section" id="faq" data-screen-label="FAQ">
      <header className="fd-section-head">
        <div className="fd-eyebrow">— Frequently asked</div>
        <h2 className="fd-h2">The questions we get <span className="fd-accent-soft">every time</span>.</h2>
      </header>
      <FAQ items={HOME_FAQ} />
    </section>
  );
}

/* ===== TESTIMONIAL ===== */
function Testimonial() {
  return (
    <section className="fd-section fd-testimonial" data-screen-label="Testimonial">
      <div className="fd-eyebrow">— Word of mouth</div>
      <blockquote className="fd-quote">
        <span className="fd-quote-mark">"</span>
        They built us a site we actually look forward to updating. Six weeks, one founder, no slop — and it <span className="fd-accent">shipped on time</span>.
      </blockquote>
      <footer className="fd-quote-foot">
        <div className="fd-quote-avatar">RH</div>
        <div>
          <div className="fd-quote-name">Rae Hollis</div>
          <div className="fd-quote-role">Founder, Magma Studios</div>
        </div>
      </footer>
    </section>
  );
}

/* ===== FINAL CTA ===== */
function FinalCTA() {
  return (
    <section className="fd-section" id="book" data-screen-label="Final CTA">
      <div className="fd-cta-panel">
        <div className="fd-cta-left">
          <div className="fd-eyebrow">— Next step</div>
          <h2 className="fd-h2" style={{ marginTop: 16 }}>Book a call. <span className="fd-accent">30 minutes.</span></h2>
          <p className="fd-lead" style={{ marginTop: 16 }}>We'll talk about what you're building, what you need, and whether we're the right shop. If we're not, we'll tell you who is.</p>
        </div>
        <div className="fd-cta-right">
          <MagneticButton label="Book a call" variant="primary" large href="contact.html" />
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--fg4)', letterSpacing: '.06em' }}>
            <span className="fd-live-dot" style={{ marginRight: 8, verticalAlign: 'middle' }} />
            Replies within 1 working day · No sales calls
          </div>
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { Hero, CaseGrid, ServicesPreview, Pricing, HomeFAQ, Testimonial, FinalCTA });
