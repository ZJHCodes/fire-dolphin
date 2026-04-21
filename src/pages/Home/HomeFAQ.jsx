import { FAQ } from '../../components/FAQ'

const HOME_FAQ = [
  {
    q: 'What does a Fire Dolphin website cost?',
    a: 'Landing pages start at $12,000 (3 weeks). Full marketing sites start at $28,000 (6 weeks). Hosting is $49/month. Every engagement is fixed-scope and fixed-price — if the work grows, we quote the delta before we touch it.',
  },
  {
    q: 'How long does a project take?',
    a: 'A landing page is 3 weeks end-to-end. A full site is 6 weeks. We start the week after a signed SOW, and we only run one project at a time — so the timeline is ours to keep.',
  },
  {
    q: 'Do you work with pre-seed and seed stage startups?',
    a: "Yes. Most of our work is with founders who need a site that does not look like everybody else's Framer template. We are comfortable on Next.js, Astro, and plain HTML.",
  },
  {
    q: 'Do you use templates or AI-generated design?',
    a: 'No. Every site is designed and built from a blank canvas against your brand. We use AI as a drafting tool for copy and code, never for final design.',
  },
  {
    q: 'Who owns the work?',
    a: 'You do. Full transfer of copyright and code on final payment. We keep a case study right, which we will ask you about before publishing.',
  },
  {
    q: 'Where are you based?',
    a: 'Fire Dolphin is a two-person studio with a desk in Lisbon and another in New York. We work with clients in every timezone and do most of it asynchronously.',
  },
]

export function HomeFAQ() {
  return (
    <section className="py-[120px] px-6 max-w-8xl mx-auto" id="faq" data-screen-label="FAQ">
      <header className="flex flex-col gap-4 mb-14 max-w-[780px]">
        <div className="font-mono text-[12px] tracking-[0.18em] uppercase font-medium" style={{ color: 'var(--accent)' }}>
          — Frequently asked
        </div>
        <h2
          className="font-display font-medium m-0"
          style={{ fontSize: 'clamp(2rem, 1.2rem + 2.4vw, 3.75rem)', letterSpacing: '-0.03em', lineHeight: 1.02, color: 'var(--fg1)', textWrap: 'balance' }}
        >
          The questions we get{' '}
          <span style={{ color: 'var(--ember-300)' }}>every time</span>.
        </h2>
      </header>
      <FAQ items={HOME_FAQ} />
    </section>
  )
}
