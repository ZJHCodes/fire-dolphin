import { MagneticButton } from '../../components/MagneticButton'

function HeroVisual() {
  return (
    <div
      className="relative overflow-hidden rounded-2xl border border-fd-border bg-fd-bg-elevated"
      style={{
        aspectRatio: '4/5',
        boxShadow: '0 40px 100px -30px rgba(0,0,0,.6), 0 0 80px -20px rgba(255,107,53,.35)',
      }}
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(60% 80% at 50% 100%, rgba(255,107,53,.6), transparent 60%), radial-gradient(50% 60% at 80% 30%, rgba(255,209,102,.5), transparent 60%), linear-gradient(180deg, #0a1628, #07111f)',
        }}
      />
      <div
        className="absolute inset-0 opacity-30 mix-blend-overlay"
        style={{ backgroundImage: 'url(/assets/noise.svg)' }}
      />
      <div className="absolute top-6 left-6 font-mono text-[11px] tracking-[0.16em]" style={{ color: '#ffd166' }}>
        — NOW BURNING · 001
      </div>
      <div
        className="absolute bottom-7 left-7 right-7 font-display font-medium text-[28px] leading-[1.1] tracking-[-0.02em]"
        style={{ color: '#f7f3ec' }}
      >
        A studio of two. Every pixel hand-placed.
      </div>
    </div>
  )
}

function HeroContent({ centered = false, headline }) {
  const words = headline.trim().split(' ')
  const last = words.pop()
  const rest = words.join(' ')
  const lastWord = last.replace(/[.!?]$/, '')
  const punct = (last.match(/[.!?]$/) || [''])[0]

  return (
    <>
      <div className="font-mono text-[12px] tracking-[0.18em] uppercase font-medium" style={{ color: 'var(--accent)' }}>
        — Independent studio · EST 2026
      </div>
      <h1
        className="font-display font-medium m-0"
        style={{
          fontSize: 'clamp(3rem, 1.5rem + 6vw, 7.5rem)',
          lineHeight: 0.98,
          letterSpacing: '-0.035em',
          color: 'var(--fg1)',
          textWrap: 'balance',
        }}
      >
        {rest && `${rest} `}
        <span style={{ color: 'var(--accent)' }}>{lastWord}</span>
        <span style={{ color: 'var(--accent)' }}>{punct}</span>
      </h1>
      <p
        className={`text-[19px] leading-[1.55] m-0 max-w-[620px] ${centered ? 'mx-auto' : ''}`}
        style={{ color: 'var(--fg2)' }}
      >
        We design and build marketing sites that load fast, convert well, and still look the part in two years.
        Two-person studio. No templates. No stock. One project at a time.
      </p>
      <div className={`flex gap-3 flex-wrap ${centered ? 'justify-center' : ''}`}>
        <MagneticButton label="Book a call" variant="primary" to="/contact" large />
        <MagneticButton label="See the work" variant="ghost" to="/work" />
      </div>
      <div className={`flex items-center gap-[14px] flex-wrap font-mono text-[12px] tracking-[0.06em] mt-2 ${centered ? 'justify-center' : ''}`} style={{ color: 'var(--fg4)' }}>
        <span
          className="inline-block w-2 h-2 rounded-full animate-pulse-dot"
          style={{ background: 'var(--success)', boxShadow: '0 0 12px var(--success)' }}
        />
        <span>Booking Q3 2026</span>
        <span className="w-[3px] h-[3px] rounded-full bg-current opacity-40 inline-block" />
        <span>4 slots open</span>
        <span className="w-[3px] h-[3px] rounded-full bg-current opacity-40 inline-block" />
        <span>From $12k · 4–8 weeks</span>
      </div>
    </>
  )
}

export function Hero({ tweaks }) {
  const layout = tweaks?.heroLayout ?? 'default'
  const headline = tweaks?.heroHeadline ?? 'Websites that burn slow.'

  const heroBg = (
    <>
      <div
        className="absolute inset-0 z-0"
        style={{
          background: `
            radial-gradient(60% 70% at 20% 110%, rgba(255,107,53,.55), transparent 60%),
            radial-gradient(55% 60% at 85% 100%, rgba(240,78,26,.45), transparent 60%),
            radial-gradient(80% 70% at 50% 130%, rgba(255,209,102,.35), transparent 65%)
          `,
        }}
      />
      <div
        className="absolute inset-0 z-0 opacity-40 mix-blend-overlay pointer-events-none"
        style={{ backgroundImage: 'url(/assets/noise.svg)' }}
      />
    </>
  )

  const sectionBase = 'relative overflow-hidden min-h-[720px] flex items-center justify-center'
  const sectionStyle = { padding: '120px 24px' }

  if (layout === 'split') {
    return (
      <section className={sectionBase} style={sectionStyle} data-screen-label="Hero">
        {heroBg}
        <div className="relative z-[3] w-full max-w-[1240px] grid md:grid-cols-[1.1fr_0.9fr] gap-12 items-center">
          <div className="flex flex-col gap-7">
            <HeroContent headline={headline} />
          </div>
          <HeroVisual />
        </div>
      </section>
    )
  }

  if (layout === 'asym') {
    return (
      <section className={sectionBase} style={sectionStyle} data-screen-label="Hero">
        {heroBg}
        <div className="relative z-[3] w-full max-w-[1240px] flex flex-col gap-7">
          <HeroContent headline={headline} />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full mt-6 pt-6 border-t border-fd-border">
            {[['— Next available', 'Q3 2026'], ['— Typical build', '4–8 weeks'], ['— Starting at', '$12,000']].map(
              ([label, val]) => (
                <div key={label} className="flex flex-col gap-1">
                  <span className="font-mono text-[11px] tracking-[0.14em] uppercase" style={{ color: 'var(--fg4)' }}>{label}</span>
                  <span className="font-display font-medium text-[18px] tracking-[-0.01em]" style={{ color: 'var(--fg1)' }}>{val}</span>
                </div>
              )
            )}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className={sectionBase} style={sectionStyle} data-screen-label="Hero">
      {heroBg}
      <div
        className={`relative z-[3] max-w-[1100px] w-full flex flex-col gap-7 ${layout === 'centered' ? 'items-center text-center' : 'items-start'}`}
      >
        <HeroContent headline={headline} centered={layout === 'centered'} />
      </div>
    </section>
  )
}
