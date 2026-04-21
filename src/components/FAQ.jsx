import { useState } from 'react'

export function FAQ({ items }) {
  const [open, setOpen] = useState(0)

  return (
    <div itemScope itemType="https://schema.org/FAQPage">
      {items.map((item, i) => (
        <div
          key={i}
          className={`border-t border-fd-border ${i === items.length - 1 ? 'border-b' : ''}`}
          itemScope
          itemProp="mainEntity"
          itemType="https://schema.org/Question"
        >
          <button
            className="w-full flex items-center justify-between gap-6 py-6 bg-transparent border-0 cursor-pointer text-left font-display font-medium tracking-[-0.015em] text-fd-fg1 transition-colors duration-[160ms] hover:text-fd-accent"
            style={{ fontSize: 'clamp(1.125rem, 0.9rem + 0.8vw, 1.5rem)' }}
            onClick={() => setOpen(open === i ? -1 : i)}
            aria-expanded={open === i}
          >
            <span itemProp="name">{item.q}</span>
            <span
              className="w-7 h-7 rounded-full border border-fd-border flex items-center justify-center flex-shrink-0 text-fd-accent font-mono font-medium"
              style={{
                transition: 'transform 320ms var(--ease-spring), background 160ms',
                transform: open === i ? 'rotate(45deg)' : 'none',
                background: open === i ? 'color-mix(in oklab, var(--accent) 15%, transparent)' : 'transparent',
              }}
            >
              +
            </span>
          </button>
          <div
            className="overflow-hidden"
            style={{
              maxHeight: open === i ? '400px' : '0',
              transition: 'max-height 420ms var(--ease-out-expo)',
            }}
            itemScope
            itemProp="acceptedAnswer"
            itemType="https://schema.org/Answer"
          >
            <div className="pb-6 text-[15px] leading-[1.65] text-fd-fg3 max-w-[680px]" itemProp="text">
              {item.a}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
