import { useState, useEffect } from 'react'
import { MagneticButton } from './MagneticButton'

export function StickyCTA() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 800)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div
      className="fixed bottom-5 left-1/2 z-40 flex items-center gap-4 rounded-full border border-fd-border pl-5 pr-2 py-2 max-w-[calc(100vw-40px)]"
      style={{
        transform: `translateX(-50%) translateY(${visible ? '0' : '200%'})`,
        transition: 'transform 420ms var(--ease-out-expo)',
        background: 'color-mix(in oklab, var(--ground-900) 90%, transparent)',
        backdropFilter: 'blur(14px) saturate(150%)',
        WebkitBackdropFilter: 'blur(14px) saturate(150%)',
        boxShadow: '0 20px 60px -20px rgba(0,0,0,.6)',
      }}
      aria-hidden={!visible}
    >
      <span className="font-mono text-[12px] text-fd-fg2 tracking-[0.04em] whitespace-nowrap overflow-hidden text-ellipsis">
        <span
          className="inline-block w-2 h-2 rounded-full animate-pulse-dot mr-2 align-middle"
          style={{ background: 'var(--success)', boxShadow: '0 0 12px var(--success)' }}
        />
        <b className="text-fd-fg1 font-semibold">Booking Q3 2026</b> · 4 slots
      </span>
      <MagneticButton label="Book a call" small to="/contact" />
    </div>
  )
}
