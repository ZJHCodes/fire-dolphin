import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { MagneticButton } from '../../components/MagneticButton'

const ALL_CASES = [
  {
    num: '007', slug: 'magma', name: 'Magma Studios', tag: 'Marketing rebuild',
    year: '2026', weeks: '6 weeks', stack: 'Next.js', featured: true,
    desc: 'Full marketing rebuild — hero parallax, scroll-linked case grid, bespoke type lockups. Replaced a Webflow template with something they could actually ship features against.',
    metrics: [['+62%', 'organic traffic'], ['1.2s', 'largest paint'], ['0', 'framework swaps']],
  },
  {
    num: '006', slug: 'tidepool', name: 'Tidepool Docs', tag: 'Documentation',
    year: '2025', weeks: '4 weeks', stack: 'Astro',
    desc: 'Technical documentation with a playful voice. Custom MDX components, living color system, zero-config search.',
    metrics: [['92', 'lighthouse'], ['140', 'MDX pages'], ['0.4s', 'p75 TTFB']],
  },
  {
    num: '005', slug: 'ember', name: 'Ember Brewing', tag: 'Brand + commerce',
    year: '2025', weeks: '8 weeks', stack: 'Shopify',
    desc: 'Brand refresh and e-commerce storefront. Custom product configurator with 18 real SKUs.',
    metrics: [['+40%', 'AOV'], ['18', 'SKUs'], ['3.1%', 'CVR']],
  },
  {
    num: '004', slug: 'northlight', name: 'Northlight Pods', tag: 'Podcast network',
    year: '2025', weeks: '5 weeks', stack: 'Next.js',
    desc: 'Quiet, image-forward site for a podcast network. Transcript-searchable across 140 episodes.',
    metrics: [['140', 'episodes'], ['3.4×', 'dwell time'], ['0.2s', 'search']],
  },
  {
    num: '003', slug: 'coastline', name: 'Coastline Capital', tag: 'Venture firm',
    year: '2024', weeks: '5 weeks', stack: 'Next.js',
    desc: 'Editorial-forward venture firm site. Portfolio grid, quarterly letters, quiet typography.',
    metrics: [['22', 'portfolio pages'], ['A+', 'security'], ['100', 'a11y']],
  },
  {
    num: '002', slug: 'flint', name: 'Flint Records', tag: 'Record label',
    year: '2024', weeks: '4 weeks', stack: 'Astro',
    desc: 'A record label site that doubles as a release archive. WebGL vinyl on the landing, real catalogue underneath.',
    metrics: [['48', 'releases'], ['WebGL', 'vinyl'], ['A', 'perf']],
  },
]

function CaseRow({ item }) {
  const [hover, setHover] = useState(false)

  return (
    <div
      id={item.slug}
      className="grid items-start py-8 border-t border-fd-border"
      style={{
        gridTemplateColumns: '80px 1fr auto 40px',
        gap: '32px',
        background: hover ? 'linear-gradient(90deg, rgba(255,107,53,.04), transparent 50%)' : 'transparent',
        transition: 'background 200ms',
        cursor: 'default',
      }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <div className="font-mono text-[12px] tracking-[0.14em] pt-2" style={{ color: 'var(--fg4)' }}>
        {item.num}
      </div>
      <div>
        <h3
          className="font-display font-medium m-0 mb-[10px] relative inline-block"
          style={{ fontSize: 'clamp(1.5rem, 1rem + 1.6vw, 2.5rem)', letterSpacing: '-0.025em', color: 'var(--fg1)' }}
        >
          {item.name}
          <span
            className="absolute bottom-[-2px] left-0 right-0 h-[2px] origin-left"
            style={{
              background: 'var(--accent)',
              transform: hover ? 'scaleX(1)' : 'scaleX(0)',
              transition: 'transform 420ms var(--ease-out-expo)',
            }}
          />
        </h3>
        <p className="text-[15px] leading-[1.55] m-0 max-w-[560px]" style={{ color: 'var(--fg3)' }}>
          {item.desc}
        </p>
        <div className="flex gap-[18px] mt-3 flex-wrap">
          {item.metrics.map((m, i) => (
            <div key={i} className="flex flex-col gap-0.5">
              <span className="font-display font-medium text-[22px] tracking-[-0.02em]" style={{ color: 'var(--fg1)' }}>{m[0]}</span>
              <span className="font-mono text-[10px] tracking-[0.14em] uppercase" style={{ color: 'var(--fg4)' }}>{m[1]}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="font-mono text-[11px] tracking-[0.1em] pt-[10px] flex flex-col gap-1 text-right" style={{ color: 'var(--fg4)' }}>
        <span>{item.year}</span>
        <span>{item.weeks}</span>
        <span>{item.stack}</span>
      </div>
      <div
        className="font-display text-[24px] pt-[10px]"
        style={{
          color: 'var(--accent)',
          opacity: hover ? 1 : 0,
          transform: hover ? 'translateX(0)' : 'translateX(-8px)',
          transition: 'opacity 240ms, transform 240ms var(--ease-out-expo)',
        }}
      >
        →
      </div>
    </div>
  )
}

export default function WorkPage() {
  return (
    <>
      <Helmet>
        <title>Work — Fire Dolphin · Selected projects 2024–2026</title>
        <meta name="description" content="Six case studies across marketing, commerce, documentation, and editorial. All live. All shipped on time." />
        <link rel="canonical" href="https://firedolph.in/work" />
      </Helmet>

      <section className="pt-[120px] pb-16 px-6 max-w-8xl mx-auto border-b border-fd-border">
        <div className="flex flex-col gap-5 max-w-[900px]">
          <div className="font-mono text-[12px] tracking-[0.18em] uppercase font-medium" style={{ color: 'var(--accent)' }}>
            — Selected work · 2024–2026
          </div>
          <h1
            className="font-display font-medium m-0"
            style={{ fontSize: 'clamp(2.5rem, 1.5rem + 4vw, 5rem)', letterSpacing: '-0.035em', lineHeight: 1, color: 'var(--fg1)', textWrap: 'balance' }}
          >
            Small catalogue.{' '}
            <span style={{ color: 'var(--ember-300)' }}>Each one shipped.</span>
          </h1>
          <p className="text-[20px] leading-[1.5] m-0 max-w-[640px]" style={{ color: 'var(--fg2)' }}>
            Six case studies across marketing, commerce, documentation, and editorial. All live. All shipped on time.
          </p>
          <div className="flex gap-[10px] items-center flex-wrap font-mono text-[11px] tracking-[0.1em]" style={{ color: 'var(--fg4)' }}>
            <span
              className="inline-flex items-center gap-2 px-[10px] py-1 rounded-full border border-fd-border bg-fd-bg-elevated"
            >
              <span
                className="w-2 h-2 rounded-full animate-pulse-dot"
                style={{ background: 'var(--success)', boxShadow: '0 0 12px var(--success)' }}
              />
              Booking Q3 2026
            </span>
            <span>·</span><span>6 shipped</span>
            <span>·</span><span>100% on-time</span>
          </div>
        </div>
      </section>

      <section className="py-[120px] px-6 max-w-8xl mx-auto">
        <div>
          {ALL_CASES.map(c => <CaseRow key={c.num} item={c} />)}
          <div className="border-b border-fd-border" />
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-[120px] px-6 max-w-8xl mx-auto">
        <div
          className="relative overflow-hidden rounded-3xl border border-fd-border p-14 grid grid-cols-1 md:grid-cols-[1.1fr_1fr] gap-10"
          style={{ background: 'linear-gradient(180deg, rgba(255,107,53,.06), transparent 70%), var(--bg-elevated)' }}
        >
          <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(60% 80% at 100% 100%, rgba(255,107,53,.18), transparent 60%)' }} />
          <div className="relative z-[1]">
            <div className="font-mono text-[12px] tracking-[0.18em] uppercase font-medium" style={{ color: 'var(--accent)' }}>— Next step</div>
            <h2 className="font-display font-medium mt-4 mb-4" style={{ fontSize: 'clamp(2rem, 1.2rem + 2.4vw, 3.75rem)', letterSpacing: '-0.03em', lineHeight: 1.02, color: 'var(--fg1)' }}>
              Want to be <span style={{ color: 'var(--accent)' }}>008?</span>
            </h2>
            <p className="text-[19px] leading-[1.55] m-0" style={{ color: 'var(--fg2)' }}>
              Tell us what you're building. 30-minute call, no sales pitch.
            </p>
          </div>
          <div className="relative z-[1] flex flex-col justify-end gap-4">
            <MagneticButton label="Book a call" variant="primary" large to="/contact" />
          </div>
        </div>
      </section>
    </>
  )
}
