import { useState } from 'react'
import { MagneticButton } from '../../components/MagneticButton'

const CASES = [
  {
    num: '007', name: 'Magma Studios', featured: true, slug: 'magma',
    desc: 'Full marketing rebuild — hero parallax, scroll-linked case grid, bespoke type lockups.',
    meta: ['2026', '6 weeks', 'Next.js'],
  },
  {
    num: '006', name: 'Tidepool Docs', slug: 'tidepool',
    desc: 'Technical documentation with a playful voice. Custom MDX components, living color system.',
    meta: ['2025', '4 weeks', 'Astro'],
  },
  {
    num: '005', name: 'Ember Brewing', slug: 'ember',
    desc: 'Brand refresh and e-commerce storefront. Custom product configurator with 18 real SKUs.',
    meta: ['2025', '8 weeks', 'Shopify'],
  },
  {
    num: '004', name: 'Northlight Pods', slug: 'northlight',
    desc: 'Image-forward site for a podcast network. Transcript-searchable across 140 episodes.',
    meta: ['2025', '5 weeks', 'Next.js'],
  },
]

function CaseCard({ item }) {
  const [hover, setHover] = useState(false)

  return (
    <a
      className="flex flex-col border border-fd-border rounded-2xl overflow-hidden bg-fd-bg-elevated cursor-pointer no-underline text-inherit"
      href={`/work#${item.slug}`}
      style={{
        transition: 'transform 320ms var(--ease-out-expo), border-color 240ms, box-shadow 320ms',
        background: item.featured
          ? 'linear-gradient(180deg, rgba(255,107,53,.1), transparent 60%), var(--bg-elevated)'
          : 'var(--bg-elevated)',
        borderColor: item.featured
          ? 'color-mix(in oklab, #FF6B35 25%, var(--border))'
          : hover
          ? 'var(--ember-600)'
          : 'var(--border)',
        transform: hover ? 'translateY(-4px)' : 'none',
        boxShadow: hover ? '0 20px 60px -20px rgba(0,0,0,.6), 0 0 50px -20px rgba(255,107,53,.35)' : 'none',
      }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <div className="relative overflow-hidden" style={{ aspectRatio: '16/9' }}>
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(40% 50% at 30% 70%, rgba(255,107,53,.45), transparent 60%), radial-gradient(50% 60% at 75% 30%, rgba(255,209,102,.3), transparent 60%), linear-gradient(180deg, var(--surface), var(--bg-elevated))',
            transition: 'transform 600ms var(--ease-out-expo)',
            transform: hover ? 'scale(1.05)' : 'scale(1)',
          }}
        />
        <div className="absolute top-[18px] left-5 font-mono text-[11px] tracking-[0.18em]" style={{ color: 'var(--fg2)', zIndex: 2 }}>
          {item.num}
        </div>
        <div
          className="absolute bottom-[18px] right-5 flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] uppercase"
          style={{
            color: 'var(--accent)',
            zIndex: 2,
            opacity: hover ? 1 : 0,
            transition: 'opacity 240ms',
          }}
        >
          <span
            className="w-[6px] h-[6px] rounded-full"
            style={{ background: 'var(--accent)', boxShadow: '0 0 10px var(--accent)' }}
          />
          View case
        </div>
      </div>
      <div className="px-6 pt-[22px] pb-[26px] flex flex-col gap-[10px]">
        <h3 className="font-display text-[24px] font-semibold tracking-[-0.02em] m-0" style={{ color: 'var(--fg1)' }}>
          {item.name}
        </h3>
        <p className="text-[14px] leading-[1.55] m-0" style={{ color: 'var(--fg3)' }}>
          {item.desc}
        </p>
        <div className="flex items-center gap-[10px] font-mono text-[11px] mt-2" style={{ color: 'var(--fg4)' }}>
          {item.meta.map((m, i) => (
            <span key={i} className="flex items-center gap-[10px]">
              {m}
              {i < item.meta.length - 1 && (
                <span className="w-[3px] h-[3px] rounded-full bg-current opacity-40 inline-block" />
              )}
            </span>
          ))}
        </div>
      </div>
    </a>
  )
}

export function CaseGrid() {
  return (
    <section className="py-[120px] px-6 max-w-8xl mx-auto" id="work" data-screen-label="Work preview">
      <header className="flex flex-col gap-4 mb-14 max-w-[780px]">
        <div className="font-mono text-[12px] tracking-[0.18em] uppercase font-medium" style={{ color: 'var(--accent)' }}>
          — Selected work · 2024–2026
        </div>
        <h2
          className="font-display font-medium m-0"
          style={{ fontSize: 'clamp(2rem, 1.2rem + 2.4vw, 3.75rem)', letterSpacing: '-0.03em', lineHeight: 1.02, color: 'var(--fg1)', textWrap: 'balance' }}
        >
          Small catalogue.{' '}
          <span style={{ color: 'var(--ember-300)' }}>Deep attention.</span>
        </h2>
      </header>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {CASES.map(c => <CaseCard key={c.num} item={c} />)}
      </div>
      <div className="mt-10">
        <MagneticButton label="See all work" variant="ghost" to="/work" />
      </div>
    </section>
  )
}
