import { MagneticButton } from '../../components/MagneticButton'

export function FinalCTA() {
  return (
    <section className="py-[120px] px-6 max-w-8xl mx-auto" id="book" data-screen-label="Final CTA">
      <div
        className="relative overflow-hidden rounded-3xl border border-fd-border p-14 grid grid-cols-1 md:grid-cols-[1.1fr_1fr] gap-10"
        style={{
          background: 'linear-gradient(180deg, rgba(255,107,53,.06), transparent 70%), var(--bg-elevated)',
        }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(60% 80% at 100% 100%, rgba(255,107,53,.18), transparent 60%)' }}
        />
        <div className="relative z-[1]">
          <div className="font-mono text-[12px] tracking-[0.18em] uppercase font-medium" style={{ color: 'var(--accent)' }}>
            — Next step
          </div>
          <h2
            className="font-display font-medium mt-4 mb-4"
            style={{ fontSize: 'clamp(2rem, 1.2rem + 2.4vw, 3.75rem)', letterSpacing: '-0.03em', lineHeight: 1.02, color: 'var(--fg1)' }}
          >
            Book a call.{' '}
            <span style={{ color: 'var(--accent)' }}>30 minutes.</span>
          </h2>
          <p className="text-[19px] leading-[1.55] m-0 max-w-[620px]" style={{ color: 'var(--fg2)' }}>
            We'll talk about what you're building, what you need, and whether we're the right shop. If we're not, we'll tell you who is.
          </p>
        </div>
        <div className="relative z-[1] flex flex-col justify-end gap-4">
          <MagneticButton label="Book a call" variant="primary" large to="/contact" />
          <div className="font-mono text-[12px] tracking-[0.06em]" style={{ color: 'var(--fg4)' }}>
            <span
              className="inline-block w-2 h-2 rounded-full animate-pulse-dot mr-2 align-middle"
              style={{ background: 'var(--success)', boxShadow: '0 0 12px var(--success)' }}
            />
            Replies within 1 working day · No sales calls
          </div>
        </div>
      </div>
    </section>
  )
}
