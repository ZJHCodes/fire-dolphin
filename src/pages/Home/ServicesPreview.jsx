import { useState } from 'react'

const SERVICES = [
  {
    num: '01', title: 'Websites',
    blurb: 'Marketing sites, landing pages, documentation. Bespoke design and custom code. From $12k, 4–8 weeks.',
  },
  {
    num: '02', title: 'Hosting',
    blurb: 'Managed hosting on Cloudflare + edge CDN. 99.99% uptime, sub-200ms TTFB globally, zero ops from you. From $49/month.',
  },
]

function ServiceRow({ item }) {
  const [hover, setHover] = useState(false)

  return (
    <a
      className="grid items-start py-8 border-t border-fd-border cursor-pointer no-underline"
      style={{
        gridTemplateColumns: '80px 1fr 40px',
        gap: '32px',
        background: hover ? 'linear-gradient(90deg, rgba(255,107,53,.04), transparent 50%)' : 'transparent',
        transition: 'background 200ms',
      }}
      href="/services"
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
          {item.title}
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
          {item.blurb}
        </p>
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
    </a>
  )
}

export function ServicesPreview() {
  return (
    <section className="py-[120px] px-6 max-w-8xl mx-auto" id="services" data-screen-label="Services preview">
      <header className="flex flex-col gap-4 mb-14 max-w-[780px]">
        <div className="font-mono text-[12px] tracking-[0.18em] uppercase font-medium" style={{ color: 'var(--accent)' }}>
          — What we do
        </div>
        <h2
          className="font-display font-medium m-0"
          style={{ fontSize: 'clamp(2rem, 1.2rem + 2.4vw, 3.75rem)', letterSpacing: '-0.03em', lineHeight: 1.02, color: 'var(--fg1)', textWrap: 'balance' }}
        >
          Two things.{' '}
          <span style={{ color: 'var(--ember-300)' }}>Done properly.</span>
        </h2>
      </header>
      <div>
        {SERVICES.map(s => <ServiceRow key={s.num} item={s} />)}
        <div className="border-b border-fd-border" />
      </div>
    </section>
  )
}
