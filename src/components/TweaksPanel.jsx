export function TweaksPanel({ tweaks, update, editMode, theme, setTheme }) {
  if (!editMode) return null

  const Opt = ({ active, onClick, children }) => (
    <button
      className="font-mono text-[11px] px-[10px] py-[6px] rounded-full border cursor-pointer transition-all duration-[160ms]"
      style={{
        background: active ? 'var(--accent)' : 'transparent',
        color: active ? 'var(--accent-ink)' : 'var(--fg2)',
        borderColor: active ? 'var(--accent)' : 'var(--border)',
      }}
      onClick={onClick}
    >
      {children}
    </button>
  )

  return (
    <aside
      className="fixed right-5 bottom-5 z-[80] w-80 max-h-[calc(100vh-40px)] overflow-y-auto rounded-2xl border border-fd-border p-5 flex flex-col gap-4"
      style={{
        background: 'color-mix(in oklab, var(--ground-900) 95%, transparent)',
        backdropFilter: 'blur(16px) saturate(150%)',
        WebkitBackdropFilter: 'blur(16px) saturate(150%)',
        boxShadow: '0 24px 60px -12px rgba(0,0,0,.7)',
      }}
      role="dialog"
      aria-label="Tweaks"
    >
      <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.16em] uppercase text-fd-accent">
        <span>— Tweaks</span>
        <span className="text-fd-fg4">v1</span>
      </div>

      <div className="flex flex-col gap-2">
        <div className="font-mono text-[10px] tracking-[0.14em] uppercase text-fd-fg4">Theme</div>
        <div className="flex gap-[6px] flex-wrap">
          <Opt active={theme === 'dark'} onClick={() => setTheme('dark')}>Dark</Opt>
          <Opt active={theme === 'light'} onClick={() => setTheme('light')}>Light</Opt>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <div className="font-mono text-[10px] tracking-[0.14em] uppercase text-fd-fg4">Hero layout</div>
        <div className="flex gap-[6px] flex-wrap">
          {[['default', 'Default'], ['centered', 'Centered'], ['split', 'Split'], ['asym', 'Asymmetric']].map(([v, label]) => (
            <Opt key={v} active={tweaks.heroLayout === v} onClick={() => update('heroLayout', v)}>{label}</Opt>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <div className="font-mono text-[10px] tracking-[0.14em] uppercase text-fd-fg4">Hero headline</div>
        <input
          className="bg-fd-bg-elevated border border-fd-border text-fd-fg1 rounded-md px-[10px] py-2 font-body text-[13px] outline-none w-full"
          style={{ transition: 'border-color 160ms' }}
          onFocus={e => (e.target.style.borderColor = 'var(--accent)')}
          onBlur={e => (e.target.style.borderColor = 'var(--border)')}
          value={tweaks.heroHeadline}
          onChange={e => update('heroHeadline', e.target.value)}
        />
      </div>

      <div className="flex flex-col gap-2">
        <div className="font-mono text-[10px] tracking-[0.14em] uppercase text-fd-fg4">Font pair</div>
        <div className="flex gap-[6px] flex-wrap">
          {[
            ['space-grotesk', 'Space Grotesk'],
            ['fraunces-inter', 'Fraunces + Inter'],
            ['ibm-plex', 'IBM Plex'],
            ['editorial', 'Editorial serif'],
          ].map(([v, label]) => (
            <Opt key={v} active={tweaks.fontPair === v} onClick={() => update('fontPair', v)}>{label}</Opt>
          ))}
        </div>
      </div>
    </aside>
  )
}
