import { Link } from 'react-router-dom'
import { MagneticButton } from './MagneticButton'
import { ThemeToggle } from './ThemeToggle'

const NAV_ITEMS = [
  { label: 'Work',     to: '/work' },
  { label: 'Services', to: '/services' },
  { label: 'About',    to: '/about' },
  { label: 'Contact',  to: '/contact' },
]

export function Header({ active, theme, setTheme }) {
  return (
    <header
      className="sticky top-0 z-50 border-b border-fd-border"
      style={{
        background: 'color-mix(in oklab, var(--bg) 85%, transparent)',
        backdropFilter: 'blur(14px) saturate(150%)',
        WebkitBackdropFilter: 'blur(14px) saturate(150%)',
      }}
    >
      <div className="flex items-center justify-between gap-9 px-8 py-[14px] max-w-9xl mx-auto">
        <Link className="flex items-center gap-[10px] font-display font-semibold text-[16px] text-fd-fg1 tracking-[-0.01em]" to="/">
          <img src="/assets/logo-mark.svg" alt="" width="22" height="22" />
          <span>Fire<b className="text-fd-accent font-bold">Dolphin</b></span>
        </Link>

        <nav className="hidden md:flex gap-[26px]" aria-label="Primary">
          {NAV_ITEMS.map(item => (
            <Link
              key={item.label}
              to={item.to}
              className={`relative text-[14px] pb-1 transition-colors duration-[160ms] cursor-pointer ${
                active === item.label ? 'text-fd-accent' : 'text-fd-fg2 hover:text-fd-fg1'
              }`}
            >
              {item.label}
              <span
                className="absolute bottom-[-6px] left-0 right-0 h-[2px] bg-fd-accent origin-left transition-transform duration-[280ms] ease-[var(--ease-out-expo)]"
                style={{ transform: active === item.label ? 'scaleX(1)' : 'scaleX(0)' }}
              />
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle theme={theme} setTheme={setTheme} />
          <MagneticButton label="Book a call" small to="/contact" />
        </div>
      </div>
    </header>
  )
}
