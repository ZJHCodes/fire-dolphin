// work.jsx — case studies listing
const ALL_CASES = [
  { num: '007', slug: 'magma', name: 'Magma Studios', tag: 'Marketing rebuild', year: '2026', weeks: '6 weeks', stack: 'Next.js', desc: 'Full marketing rebuild — hero parallax, scroll-linked case grid, bespoke type lockups. Replaced a Webflow template with something they could actually ship features against.', featured: true, metrics: [['+62%','organic traffic'],['1.2s','largest paint'],['0','framework swaps']] },
  { num: '006', slug: 'tidepool', name: 'Tidepool Docs', tag: 'Documentation', year: '2025', weeks: '4 weeks', stack: 'Astro', desc: 'Technical documentation with a playful voice. Custom MDX components, living color system, zero-config search.', metrics: [['92','lighthouse'],['140','MDX pages'],['0.4s','p75 TTFB']] },
  { num: '005', slug: 'ember', name: 'Ember Brewing', tag: 'Brand + commerce', year: '2025', weeks: '8 weeks', stack: 'Shopify', desc: 'Brand refresh and e-commerce storefront. Custom product configurator with 18 real SKUs.', metrics: [['+40%','AOV'],['18','SKUs'],['3.1%','CVR']] },
  { num: '004', slug: 'northlight', name: 'Northlight Pods', tag: 'Podcast network', year: '2025', weeks: '5 weeks', stack: 'Next.js', desc: 'Quiet, image-forward site for a podcast network. Transcript-searchable across 140 episodes.', metrics: [['140','episodes'],['3.4×','dwell time'],['0.2s','search']] },
  { num: '003', slug: 'coastline', name: 'Coastline Capital', tag: 'Venture firm', year: '2024', weeks: '5 weeks', stack: 'Next.js', desc: 'Editorial-forward venture firm site. Portfolio grid, quarterly letters, quiet typography.', metrics: [['22','portfolio pages'],['A+','security'],['100','a11y']] },
  { num: '002', slug: 'flint', name: 'Flint Records', tag: 'Record label', year: '2024', weeks: '4 weeks', stack: 'Astro', desc: 'A record label site that doubles as a release archive. WebGL vinyl on the landing, real catalogue underneath.', metrics: [['48','releases'],['WebGL','vinyl'],['A','perf']] },
];

function CaseRow({ item }) {
  const [hover, setHover] = React.useState(false);
  return (
    <a id={item.slug} className="fd-svc" href="#" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} style={{ gridTemplateColumns: '80px 1fr auto 40px' }}>
      <div className="fd-svc-num">{item.num}</div>
      <div className="fd-svc-body">
        <h3 className="fd-svc-title">
          <span>{item.name}</span>
          <span className="fd-svc-underline" style={{ transform: hover ? 'scaleX(1)' : 'scaleX(0)' }} />
        </h3>
        <p className="fd-svc-blurb">{item.desc}</p>
        <div style={{ display: 'flex', gap: 18, marginTop: 12, flexWrap: 'wrap' }}>
          {item.metrics.map((m,i) => (
            <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 500, color: 'var(--fg1)', letterSpacing: '-.02em' }}>{m[0]}</span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '.14em', textTransform: 'uppercase', color: 'var(--fg4)' }}>{m[1]}</span>
            </div>
          ))}
        </div>
      </div>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--fg4)', letterSpacing: '.1em', paddingTop: 10, display: 'flex', flexDirection: 'column', gap: 4, textAlign: 'right' }}>
        <span>{item.year}</span>
        <span>{item.weeks}</span>
        <span>{item.stack}</span>
      </div>
      <div className="fd-svc-arrow" style={{ transform: hover ? 'translateX(0)' : 'translateX(-8px)', opacity: hover ? 1 : 0 }}>→</div>
    </a>
  );
}

function WorkPage() {
  return (
    <>
      <section className="fd-page-head">
        <div className="fd-page-head-inner">
          <div className="fd-eyebrow">— Selected work · 2024–2026</div>
          <h1 className="fd-page-title">Small catalogue. <span className="fd-accent-soft">Each one shipped.</span></h1>
          <p className="fd-page-sub">Six case studies across marketing, commerce, documentation, and editorial. All live. All shipped on time.</p>
          <div className="fd-meta-row">
            <span className="fd-meta-pill"><span className="fd-live-dot" /> Booking Q3 2026</span>
            <span>·</span><span>6 shipped</span>
            <span>·</span><span>100% on-time</span>
          </div>
        </div>
      </section>
      <section className="fd-section" data-screen-label="All work">
        <div className="fd-svc-list">
          {ALL_CASES.map(c => <CaseRow key={c.num} item={c} />)}
        </div>
      </section>
      <FinalCTAWork />
    </>
  );
}

function FinalCTAWork() {
  return (
    <section className="fd-section">
      <div className="fd-cta-panel">
        <div className="fd-cta-left">
          <div className="fd-eyebrow">— Next step</div>
          <h2 className="fd-h2" style={{ marginTop: 16 }}>Want to be <span className="fd-accent">008?</span></h2>
          <p className="fd-lead" style={{ marginTop: 16 }}>Tell us what you're building. 30-minute call, no sales pitch.</p>
        </div>
        <div className="fd-cta-right">
          <MagneticButton label="Book a call" variant="primary" large href="contact.html" />
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { WorkPage });
