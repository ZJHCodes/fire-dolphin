// services.jsx — detailed services
function ServicesPage() {
  return (
    <>
      <section className="fd-page-head">
        <div className="fd-page-head-inner">
          <div className="fd-eyebrow">— Services</div>
          <h1 className="fd-page-title">Two services. <span className="fd-accent-soft">Done properly.</span></h1>
          <p className="fd-page-sub">We design and build bespoke websites, then keep them alive on fast, managed hosting. That's all. One studio, one invoice, no handoffs.</p>
        </div>
      </section>

      <section className="fd-section" data-screen-label="Websites">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 56, alignItems: 'start' }} className="fd-svc-detail-grid">
          <div>
            <div className="fd-eyebrow">— 01 · Websites</div>
            <h2 className="fd-h2" style={{ marginTop: 16 }}>Marketing sites, landing pages, docs.</h2>
            <p className="fd-lead" style={{ marginTop: 20 }}>Bespoke design from a blank canvas. Custom code, no templates. Built to load fast, convert well, and still look sharp in two years.</p>
            <div style={{ display: 'flex', gap: 12, marginTop: 28, flexWrap: 'wrap' }}>
              <MagneticButton label="Book a call" variant="primary" href="contact.html" />
              <MagneticButton label="See the work" variant="ghost" href="work.html" />
            </div>
          </div>
          <div className="fd-process" style={{ gridTemplateColumns: '1fr 1fr' }}>
            {[
              ['01','Discovery','Two calls. We learn your business, your buyers, and what winning looks like.'],
              ['02','Design','Three pitched directions on round one. One chosen, iterated to done.'],
              ['03','Build','Custom code. Next.js or Astro. Performance budget enforced per page.'],
              ['04','Ship','Launch on your domain. 30–60 days of polish included.'],
            ].map(([n,t,b]) => (
              <div key={n} className="fd-step">
                <div className="fd-step-num">— {n}</div>
                <h4 className="fd-step-title">{t}</h4>
                <p className="fd-step-blurb">{b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="fd-section" data-screen-label="Hosting" style={{ borderTop: '1px solid var(--border)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 56, alignItems: 'start' }} className="fd-svc-detail-grid">
          <div>
            <div className="fd-eyebrow">— 02 · Hosting</div>
            <h2 className="fd-h2" style={{ marginTop: 16 }}>Managed edge hosting. $49/month.</h2>
            <p className="fd-lead" style={{ marginTop: 20 }}>Your site, on Cloudflare's edge. Global CDN, 99.99% uptime, daily backups, and a human to email when something breaks. Zero ops from you.</p>
            <div style={{ display: 'flex', gap: 12, marginTop: 28, flexWrap: 'wrap' }}>
              <MagneticButton label="Start hosting" variant="primary" href="contact.html" />
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
            {[
              ['99.99%','uptime SLA'],
              ['<200ms','TTFB p95 global'],
              ['Daily','off-site backups'],
              ['48h','response on changes'],
            ].map(([big,label],i) => (
              <div key={i} style={{ padding: 24, border: '1px solid var(--border)', borderRadius: 16, background: 'var(--bg-elevated)' }}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 36, fontWeight: 500, letterSpacing: '-.03em', color: 'var(--fg1)', lineHeight: 1 }}>{big}</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '.14em', textTransform: 'uppercase', color: 'var(--fg4)', marginTop: 8 }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="fd-section" data-screen-label="Pricing" style={{ borderTop: '1px solid var(--border)' }}>
        <header className="fd-section-head">
          <div className="fd-eyebrow">— Pricing</div>
          <h2 className="fd-h2">Plain numbers.</h2>
        </header>
        <Pricing />
      </section>

      <section className="fd-section" data-screen-label="Services FAQ">
        <header className="fd-section-head">
          <div className="fd-eyebrow">— FAQ</div>
          <h2 className="fd-h2">Common questions.</h2>
        </header>
        <FAQ items={[
          { q: 'What do you build on?', a: 'Most of our marketing sites are Next.js or Astro, deployed to Cloudflare. For simple brochures we ship hand-written HTML. We pick the stack based on the work, not the trend.' },
          { q: 'Can you work with our existing CMS or stack?', a: 'Usually yes. We have shipped on Sanity, Contentful, Shopify, Webflow, and plain MDX. If your stack is a mess we will say so and propose a clean path.' },
          { q: 'What does hosting include?', a: 'Everything operational: deploys, CDN, SSL, DNS, backups, monitoring, 48-hour turnaround on small changes, and a human to email. No dashboards to manage.' },
          { q: 'Do you offer hosting without the build?', a: 'Yes, if the site was built to our standards. We review the codebase first. If it needs work, we quote that as a separate project.' },
          { q: 'What if we need a change after launch?', a: 'Small changes within the polish window are free. After that, we bill hourly ($180) or you can move to hosting which includes 48-hour changes.' },
        ]} />
      </section>

      <FinalCTA />
    </>
  );
}
Object.assign(window, { ServicesPage });
