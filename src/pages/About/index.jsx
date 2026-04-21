import { Helmet } from 'react-helmet-async'
import { FinalCTA } from '../Home/FinalCTA'

const PRINCIPLES = [
  ['01', 'One project at a time', 'When we start your site, yours is the only site. We finish before we start another.'],
  ['02', 'Fixed scope, fixed price', 'We quote the whole job up front. If the work grows, we quote the delta before we touch it.'],
  ['03', 'No templates. No stock', 'Every pixel is drawn for you. If we are tempted to reach for a stock photo, we ask for a budget to hire a photographer instead.'],
  ['04', 'Ship on time', 'Six projects, all shipped on the agreed date. We will miss other things before we miss your launch.'],
]

const STATS = [
  ['2', '— People'],
  ['6', '— Sites shipped'],
  ['100%', '— On time'],
  ["Q3'26", '— Booking'],
]

const TEAM = [
  {
    initials: 'MO', name: 'Mara Oshiro', role: '— Design · Lisbon',
    bio: 'Design lead. Eight years across Stripe-adjacent agencies, then one year at a failed seed-stage product. Draws custom type when the project wants it, and a lot of the time the project wants it.',
  },
  {
    initials: 'TV', name: 'Teo Vance', role: '— Engineering · New York',
    bio: 'Build lead. Ten years writing JavaScript for other people, three years as a staff engineer at a seed-stage devtools company. Ships fast. Deletes more code than he writes.',
  },
]

export default function AboutPage() {
  return (
    <>
      <Helmet>
        <title>About — Fire Dolphin · Two-person studio, Lisbon & NYC</title>
        <meta name="description" content="Fire Dolphin is a two-person web studio with a desk in Lisbon and another in New York. We take one project at a time and ship on time." />
        <link rel="canonical" href="https://firedolph.in/about" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "AboutPage",
          "name": "About Fire Dolphin",
          "url": "https://firedolph.in/about",
          "mainEntity": { "@type": "Organization", "name": "Fire Dolphin", "foundingDate": "2026", "numberOfEmployees": 2 },
        })}</script>
      </Helmet>

      {/* Page header */}
      <section className="pt-[120px] pb-16 px-6 max-w-8xl mx-auto border-b border-fd-border">
        <div className="flex flex-col gap-5 max-w-[900px]">
          <div className="font-mono text-[12px] tracking-[0.18em] uppercase font-medium" style={{ color: 'var(--accent)' }}>— About</div>
          <h1
            className="font-display font-medium m-0"
            style={{ fontSize: 'clamp(2.5rem, 1.5rem + 4vw, 5rem)', letterSpacing: '-0.035em', lineHeight: 1, color: 'var(--fg1)', textWrap: 'balance' }}
          >
            Two people.{' '}
            <span style={{ color: 'var(--ember-300)' }}>One project at a time.</span>
          </h1>
          <p className="text-[20px] leading-[1.5] m-0 max-w-[640px]" style={{ color: 'var(--fg2)' }}>
            We started Fire Dolphin because the sites we wanted to build weren't getting built at agencies. So we built a smaller shop.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-[120px] px-6 max-w-8xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
          <div className="flex flex-col gap-5 text-[18px] leading-[1.65] max-w-[560px]" style={{ color: 'var(--fg2)' }}>
            <p className="m-0">Fire Dolphin is a two-person web design and hosting studio with a desk in Lisbon and another in New York. We met at a former agency, left within a month of each other, and started the studio in February 2026.</p>
            <p className="m-0">We pick up one project at a time. The founder we talk to on week one is the same person who ships the site on week six. That's the whole pitch.</p>
            <p className="m-0">We write our own code. We draw our own type. We don't subcontract design. We don't use AI to generate final visuals. And we tell you the price before you get on a call.</p>
          </div>
          <div className="grid grid-cols-2 gap-6 p-8 border border-fd-border rounded-2xl bg-fd-bg-elevated">
            {STATS.map(([big, label]) => (
              <div key={label}>
                <div className="font-display font-medium leading-none tracking-[-0.03em]" style={{ fontSize: 48, color: 'var(--fg1)' }}>{big}</div>
                <div className="font-mono text-[11px] tracking-[0.14em] uppercase mt-1.5" style={{ color: 'var(--fg4)' }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-[120px] px-6 max-w-8xl mx-auto border-t border-fd-border">
        <header className="flex flex-col gap-4 mb-14 max-w-[780px]">
          <div className="font-mono text-[12px] tracking-[0.18em] uppercase font-medium" style={{ color: 'var(--accent)' }}>— The studio</div>
          <h2 className="font-display font-medium m-0" style={{ fontSize: 'clamp(2rem, 1.2rem + 2.4vw, 3.75rem)', letterSpacing: '-0.03em', lineHeight: 1.02, color: 'var(--fg1)' }}>
            Mara and Teo.
          </h2>
        </header>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {TEAM.map(person => (
            <div
              key={person.name}
              className="border border-fd-border rounded-2xl p-7 bg-fd-bg-elevated flex flex-col gap-[14px]"
              style={{ transition: 'border-color 240ms' }}
              onMouseEnter={e => (e.currentTarget.style.borderColor = 'var(--ember-600)')}
              onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--border)')}
            >
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center font-display font-bold text-[20px]"
                style={{ background: 'linear-gradient(135deg, #FFD166, #FF6B35)', color: '#07111F' }}
              >
                {person.initials}
              </div>
              <div>
                <h3 className="font-display font-semibold text-[20px] tracking-[-0.01em] m-0" style={{ color: 'var(--fg1)' }}>{person.name}</h3>
                <div className="font-mono text-[11px] tracking-[0.12em] uppercase mt-1" style={{ color: 'var(--fg4)' }}>{person.role}</div>
              </div>
              <p className="text-[14px] leading-[1.55] m-0" style={{ color: 'var(--fg3)' }}>{person.bio}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Principles */}
      <section className="py-[120px] px-6 max-w-8xl mx-auto border-t border-fd-border">
        <header className="flex flex-col gap-4 mb-14 max-w-[780px]">
          <div className="font-mono text-[12px] tracking-[0.18em] uppercase font-medium" style={{ color: 'var(--accent)' }}>— How we work</div>
          <h2 className="font-display font-medium m-0" style={{ fontSize: 'clamp(2rem, 1.2rem + 2.4vw, 3.75rem)', letterSpacing: '-0.03em', lineHeight: 1.02, color: 'var(--fg1)' }}>
            Four principles.{' '}
            <span style={{ color: 'var(--ember-300)' }}>That's it.</span>
          </h2>
        </header>
        <div>
          {PRINCIPLES.map(([n, t, b], i) => (
            <div
              key={n}
              className={`grid items-start py-8 border-t border-fd-border ${i === PRINCIPLES.length - 1 ? 'border-b' : ''}`}
              style={{ gridTemplateColumns: '80px 1fr', gap: '32px' }}
            >
              <div className="font-mono text-[12px] tracking-[0.14em] pt-2" style={{ color: 'var(--fg4)' }}>{n}</div>
              <div>
                <h3 className="font-display font-medium m-0 mb-[10px]" style={{ fontSize: 'clamp(1.5rem, 1rem + 1.6vw, 2.5rem)', letterSpacing: '-0.025em', color: 'var(--fg1)' }}>{t}</h3>
                <p className="text-[15px] leading-[1.55] m-0 max-w-[560px]" style={{ color: 'var(--fg3)' }}>{b}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <FinalCTA />
    </>
  )
}
