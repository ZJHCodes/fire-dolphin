import { useState } from 'react'
import { MagneticButton } from '../../components/MagneticButton'

const PLANS = [
  {
    name: 'Landing', amt: '$12k', sub: 'One page · 3 weeks',
    desc: 'A single high-intent page. Bespoke design, fast deploy, analytics wired in.',
    feats: ['Discovery + wireframes', 'Bespoke design & build', 'Launch in 3 weeks', '30-day polish window', 'Analytics & SEO basics'],
  },
  {
    name: 'Site', amt: '$28k', sub: 'Full site · 6 weeks', featured: true, tag: 'Most picked',
    desc: 'Home, work, services, about, contact. Plus a simple CMS so you can post without us.',
    feats: ['Everything in Landing', 'Up to 8 pages', 'Lightweight CMS', 'Structured data + AEO', 'Performance budget', '60-day polish window'],
  },
  {
    name: 'Hosting', amt: '$49/mo', sub: 'Edge hosting',
    desc: 'Managed Cloudflare deploys, global CDN, daily backups, and a human to email when something breaks.',
    feats: ['Managed deploys', 'Global edge CDN', '99.99% uptime SLA', 'Daily backups', '48h response on changes'],
  },
]

function CheckIcon() {
  return (
    <span
      className="flex-shrink-0 mt-[3px]"
      style={{
        width: 14, height: 14, borderRadius: '50%',
        background: 'color-mix(in oklab, var(--accent) 15%, transparent)',
        border: '1px solid color-mix(in oklab, var(--accent) 50%, transparent)',
        display: 'inline-block',
      }}
    />
  )
}

function PriceCard({ plan }) {
  const [hover, setHover] = useState(false)

  return (
    <div
      className="border rounded-2xl p-8 flex flex-col gap-[18px] relative"
      style={{
        background: plan.featured
          ? 'linear-gradient(180deg, rgba(255,107,53,.08), transparent 60%), var(--bg-elevated)'
          : 'var(--bg-elevated)',
        borderColor: plan.featured
          ? 'color-mix(in oklab, #FF6B35 35%, var(--border))'
          : hover
          ? 'var(--ember-600)'
          : 'var(--border)',
        transition: 'transform 300ms var(--ease-out-expo), border-color 240ms, box-shadow 300ms',
        transform: hover ? 'translateY(-4px)' : 'none',
        boxShadow: hover ? '0 0 50px -20px rgba(255,107,53,.35)' : 'none',
      }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      {plan.tag && (
        <span
          className="absolute -top-[10px] right-6 font-mono text-[10px] tracking-[0.16em] uppercase px-[10px] py-1 rounded-full font-semibold"
          style={{ background: 'var(--accent)', color: 'var(--accent-ink)' }}
        >
          {plan.tag}
        </span>
      )}
      <h3 className="font-display text-[20px] font-semibold tracking-[-0.01em] m-0" style={{ color: 'var(--fg1)' }}>
        {plan.name}
      </h3>
      <div>
        <div
          className="font-display font-medium leading-none tracking-[-0.035em]"
          style={{ fontSize: 44, color: 'var(--fg1)' }}
        >
          {plan.amt}
        </div>
        <div className="font-mono text-[14px] tracking-[0.04em] mt-2" style={{ color: 'var(--fg4)' }}>
          {plan.sub}
        </div>
      </div>
      <p className="text-[14px] leading-[1.5] m-0" style={{ color: 'var(--fg3)' }}>
        {plan.desc}
      </p>
      <ul className="list-none p-0 m-0 flex flex-col gap-[10px]">
        {plan.feats.map((f, i) => (
          <li key={i} className="text-[13px] leading-[1.5] flex items-start gap-[10px]" style={{ color: 'var(--fg2)' }}>
            <CheckIcon />
            {f}
          </li>
        ))}
      </ul>
      <div className="mt-auto pt-2">
        <MagneticButton
          label={plan.featured ? 'Book a call' : 'Start here'}
          variant={plan.featured ? 'primary' : 'ghost'}
          small
          to="/contact"
        />
      </div>
    </div>
  )
}

export function Pricing() {
  return (
    <section className="py-[120px] px-6 max-w-8xl mx-auto" id="pricing" data-screen-label="Pricing">
      <header className="flex flex-col gap-4 mb-14 max-w-[780px]">
        <div className="font-mono text-[12px] tracking-[0.18em] uppercase font-medium" style={{ color: 'var(--accent)' }}>
          — Pricing
        </div>
        <h2
          className="font-display font-medium m-0"
          style={{ fontSize: 'clamp(2rem, 1.2rem + 2.4vw, 3.75rem)', letterSpacing: '-0.03em', lineHeight: 1.02, color: 'var(--fg1)', textWrap: 'balance' }}
        >
          Plain numbers.{' '}
          <span style={{ color: 'var(--ember-300)' }}>No sales calls to find out.</span>
        </h2>
        <p className="text-[19px] leading-[1.55] m-0 max-w-[620px]" style={{ color: 'var(--fg3)' }}>
          Fixed scope, fixed price. If the work grows, we quote the delta before we touch it. That's it.
        </p>
      </header>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {PLANS.map(p => <PriceCard key={p.name} plan={p} />)}
      </div>
    </section>
  )
}
