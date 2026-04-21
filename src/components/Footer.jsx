import { Link } from 'react-router-dom'

export function Footer() {
  return (
    <footer className="px-6 pt-20 pb-8 max-w-8xl mx-auto border-t border-fd-border">
      <div className="grid grid-cols-1 md:grid-cols-[1fr_1.5fr] gap-10 mb-16">
        <div className="flex items-center gap-[14px]">
          <img src="/assets/logo-mark.svg" alt="" width="28" height="28" />
          <div>
            <div className="font-display text-[20px] font-semibold text-fd-fg1 tracking-[-0.01em]">
              Fire<b className="text-fd-accent font-bold">Dolphin</b>
            </div>
            <div className="font-mono text-[11px] text-fd-fg4 tracking-[0.1em] mt-1">
              Web design & hosting · est. 2026
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
          <div className="flex flex-col gap-[10px]">
            <div className="font-mono text-[11px] text-fd-fg4 tracking-[0.14em] uppercase mb-1">Studio</div>
            <Link className="text-[13px] text-fd-fg3 hover:text-fd-accent transition-colors duration-[160ms]" to="/work">Work</Link>
            <Link className="text-[13px] text-fd-fg3 hover:text-fd-accent transition-colors duration-[160ms]" to="/services">Services</Link>
            <Link className="text-[13px] text-fd-fg3 hover:text-fd-accent transition-colors duration-[160ms]" to="/about">About</Link>
          </div>
          <div className="flex flex-col gap-[10px]">
            <div className="font-mono text-[11px] text-fd-fg4 tracking-[0.14em] uppercase mb-1">Contact</div>
            <Link className="text-[13px] text-fd-fg3 hover:text-fd-accent transition-colors duration-[160ms]" to="/contact">Book a call</Link>
            <a className="text-[13px] text-fd-fg3 hover:text-fd-accent transition-colors duration-[160ms]" href="mailto:hello@firedolph.in">hello@firedolph.in</a>
            <span className="text-[13px] text-fd-fg3">Lisbon / NYC</span>
          </div>
          <div className="flex flex-col gap-[10px]">
            <div className="font-mono text-[11px] text-fd-fg4 tracking-[0.14em] uppercase mb-1">Resources</div>
            <a className="text-[13px] text-fd-fg3 hover:text-fd-accent transition-colors duration-[160ms]" href="/llms.txt">llms.txt</a>
            <a className="text-[13px] text-fd-fg3 hover:text-fd-accent transition-colors duration-[160ms]" href="/sitemap.xml">Sitemap</a>
            <span className="text-[13px] text-fd-fg3 cursor-default">Privacy</span>
          </div>
        </div>
      </div>

      <div
        className="flex justify-between items-center font-mono text-[11px] text-fd-fg4 pt-6 gap-4 flex-wrap"
        style={{ borderTop: '1px solid var(--border-hairline)' }}
      >
        <span>© 2026 Fire Dolphin Studio</span>
        <span>Booking Q3 2026 · 4 slots open</span>
        <span>Built with care in Lisbon</span>
      </div>
    </footer>
  )
}
