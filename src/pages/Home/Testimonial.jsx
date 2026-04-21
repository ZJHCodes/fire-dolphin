export function Testimonial() {
  return (
    <section className="py-[120px] px-6 max-w-[1000px] mx-auto flex flex-col gap-8" data-screen-label="Testimonial">
      <div className="font-mono text-[12px] tracking-[0.18em] uppercase font-medium" style={{ color: 'var(--accent)' }}>
        — Word of mouth
      </div>
      <blockquote
        className="relative font-display font-normal leading-[1.25] tracking-[-0.02em] m-0"
        style={{ fontSize: 'clamp(1.75rem, 1rem + 2.4vw, 3rem)', color: 'var(--fg1)', textWrap: 'balance' }}
      >
        <span
          className="absolute font-medium leading-none"
          style={{ top: -32, left: -6, color: 'var(--accent)', fontSize: 80 }}
        >
          "
        </span>
        They built us a site we actually look forward to updating. Six weeks, one founder, no slop — and it{' '}
        <span style={{ color: 'var(--accent)' }}>shipped on time</span>.
      </blockquote>
      <footer className="flex items-center gap-[14px] m-0">
        <div
          className="w-11 h-11 rounded-full flex items-center justify-center font-display font-bold text-[14px] tracking-[0.02em] flex-shrink-0"
          style={{ background: 'linear-gradient(135deg, #FFD166, #FF6B35)', color: '#07111F' }}
        >
          RH
        </div>
        <div>
          <div className="font-display font-semibold text-[14px]" style={{ color: 'var(--fg1)' }}>Rae Hollis</div>
          <div className="font-mono text-[11px] mt-0.5" style={{ color: 'var(--fg4)' }}>Founder, Magma Studios</div>
        </div>
      </footer>
    </section>
  )
}
