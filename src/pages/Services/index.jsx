import { Helmet } from 'react-helmet-async'
import { MagneticButton } from '../../components/MagneticButton'
import { FAQ } from '../../components/FAQ'
import { Pricing } from '../Home/Pricing'
import { FinalCTA } from '../Home/FinalCTA'

const PROCESS_STEPS = [
  ['01', 'Discovery', 'Two calls. We learn your business, your buyers, and what winning looks like.'],
  ['02', 'Design', 'Three pitched directions on round one. One chosen, iterated to done.'],
  ['03', 'Build', 'Custom code. Next.js or Astro. Performance budget enforced per page.'],
  ['04', 'Ship', 'Launch on your domain. 30–60 days of polish included.'],
]

const HOSTING_STATS = [
  ['99.99%', 'uptime SLA'],
  ['<200ms', 'TTFB p95 global'],
  ['Daily', 'off-site backups'],
  ['48h', 'response on changes'],
]

const SERVICES_FAQ = [
  { q: 'What do you build on?', a: 'Most of our marketing sites are Next.js or Astro, deployed to Cloudflare. For simple brochures we ship hand-written HTML. We pick the stack based on the work, not the trend.' },
  { q: 'Can you work with our existing CMS or stack?', a: 'Usually yes. We have shipped on Sanity, Contentful, Shopify, Webflow, and plain MDX. If your stack is a mess we will say so and propose a clean path.' },
  { q: 'What does hosting include?', a: 'Everything operational: deploys, CDN, SSL, DNS, backups, monitoring, 48-hour turnaround on small changes, and a human to email. No dashboards to manage.' },
  { q: 'Do you offer hosting without the build?', a: 'Yes, if the site was built to our standards. We review the codebase first. If it needs work, we quote that as a separate project.' },
  { q: 'What if we need a change after launch?', a: 'Small changes within the polish window are free. After that, we bill hourly ($180) or you can move to hosting which includes 48-hour changes.' },
]

export default function ServicesPage() {
  return (
    <>
      <Helmet>
        <title>Services — Fire Dolphin · Websites & Managed Hosting</title>
        <meta name="description" content="We design and build bespoke websites, then keep them alive on fast, managed hosting. Fixed scope, fixed price. Starting at $12k." />
        <link rel="canonical" href="https://firedolph.in/services" />
      </Helmet>

      {/* Page header */}
      <section className="pt-[120px] pb-16 px-6 max-w-8xl mx-auto border-b border-fd-border">
        <div className="flex flex-col gap-5 max-w-[900px]">
          <div className="font-mono text-[12px] tracking-[0.18em] uppercase font-medium" style={{ color: 'var(--accent)' }}>— Services</div>
          <h1
            className="font-display font-medium m-0"
            style={{ fontSize: 'clamp(2.5rem, 1.5rem + 4vw, 5rem)', letterSpacing: '-0.035em', lineHeight: 1, color: 'var(--fg1)', textWrap: 'balance' }}
          >
            Two services.{' '}
            <span style={{ color: 'var(--ember-300)' }}>Done properly.</span>
          </h1>
          <p className="text-[20px] leading-[1.5] m-0 max-w-[640px]" style={{ color: 'var(--fg2)' }}>
            We design and build bespoke websites, then keep them alive on fast, managed hosting. That's all. One studio, one invoice, no handoffs.
          </p>
        </div>
      </section>

      {/* Websites */}
      <section className="py-[120px] px-6 max-w-8xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-14 items-start">
          <div>
            <div className="font-mono text-[12px] tracking-[0.18em] uppercase font-medium" style={{ color: 'var(--accent)' }}>— 01 · Websites</div>
            <h2
              className="font-display font-medium mt-4 mb-5"
              style={{ fontSize: 'clamp(2rem, 1.2rem + 2.4vw, 3.75rem)', letterSpacing: '-0.03em', lineHeight: 1.02, color: 'var(--fg1)' }}
            >
              Marketing sites, landing pages, docs.
            </h2>
            <p className="text-[19px] leading-[1.55] m-0 max-w-[620px] mb-7" style={{ color: 'var(--fg2)' }}>
              Bespoke design from a blank canvas. Custom code, no templates. Built to load fast, convert well, and still look sharp in two years.
            </p>
            <div className="flex gap-3 flex-wrap">
              <MagneticButton label="Book a call" variant="primary" to="/contact" />
              <MagneticButton label="See the work" variant="ghost" to="/work" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-5">
            {PROCESS_STEPS.map(([n, t, b]) => (
              <div
                key={n}
                className="border border-fd-border rounded-2xl p-7 bg-fd-bg-elevated flex flex-col gap-3"
                style={{ transition: 'border-color 240ms, transform 320ms var(--ease-out-expo)' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--ember-600)'; e.currentTarget.style.transform = 'translateY(-4px)' }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.transform = 'none' }}
              >
                <div className="font-mono text-[11px] tracking-[0.16em]" style={{ color: 'var(--accent)' }}>— {n}</div>
                <h4 className="font-display font-medium text-[20px] tracking-[-0.01em] m-0" style={{ color: 'var(--fg1)' }}>{t}</h4>
                <p className="text-[14px] leading-[1.55] m-0" style={{ color: 'var(--fg3)' }}>{b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Hosting */}
      <section className="py-[120px] px-6 max-w-8xl mx-auto border-t border-fd-border">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-14 items-start">
          <div>
            <div className="font-mono text-[12px] tracking-[0.18em] uppercase font-medium" style={{ color: 'var(--accent)' }}>— 02 · Hosting</div>
            <h2
              className="font-display font-medium mt-4 mb-5"
              style={{ fontSize: 'clamp(2rem, 1.2rem + 2.4vw, 3.75rem)', letterSpacing: '-0.03em', lineHeight: 1.02, color: 'var(--fg1)' }}
            >
              Managed edge hosting. $49/month.
            </h2>
            <p className="text-[19px] leading-[1.55] m-0 max-w-[620px] mb-7" style={{ color: 'var(--fg2)' }}>
              Your site, on Cloudflare's edge. Global CDN, 99.99% uptime, daily backups, and a human to email when something breaks. Zero ops from you.
            </p>
            <MagneticButton label="Start hosting" variant="primary" to="/contact" />
          </div>
          <div className="grid grid-cols-2 gap-5">
            {HOSTING_STATS.map(([big, label], i) => (
              <div key={i} className="p-6 border border-fd-border rounded-2xl bg-fd-bg-elevated">
                <div className="font-display font-medium leading-none tracking-[-0.03em]" style={{ fontSize: 36, color: 'var(--fg1)' }}>{big}</div>
                <div className="font-mono text-[11px] tracking-[0.14em] uppercase mt-2" style={{ color: 'var(--fg4)' }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="border-t border-fd-border">
        <div className="py-[120px] px-6 max-w-8xl mx-auto">
          <header className="flex flex-col gap-4 mb-14 max-w-[780px]">
            <div className="font-mono text-[12px] tracking-[0.18em] uppercase font-medium" style={{ color: 'var(--accent)' }}>— Pricing</div>
            <h2 className="font-display font-medium m-0" style={{ fontSize: 'clamp(2rem, 1.2rem + 2.4vw, 3.75rem)', letterSpacing: '-0.03em', lineHeight: 1.02, color: 'var(--fg1)' }}>
              Plain numbers.
            </h2>
          </header>
          <Pricing />
        </div>
      </section>

      {/* FAQ */}
      <section className="py-[120px] px-6 max-w-8xl mx-auto border-t border-fd-border">
        <header className="flex flex-col gap-4 mb-14 max-w-[780px]">
          <div className="font-mono text-[12px] tracking-[0.18em] uppercase font-medium" style={{ color: 'var(--accent)' }}>— FAQ</div>
          <h2 className="font-display font-medium m-0" style={{ fontSize: 'clamp(2rem, 1.2rem + 2.4vw, 3.75rem)', letterSpacing: '-0.03em', lineHeight: 1.02, color: 'var(--fg1)' }}>
            Common questions.
          </h2>
        </header>
        <FAQ items={SERVICES_FAQ} />
      </section>

      <FinalCTA />
    </>
  )
}
