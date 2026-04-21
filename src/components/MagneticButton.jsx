import { useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'

function ArrowIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <path d="M3 7h8M7.5 3.5L11 7l-3.5 3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function MagneticButton({ label, onClick, variant = 'primary', small = false, large = false, to, href, type }) {
  const ref = useRef(null)
  const reduced = useRef(false)

  useEffect(() => {
    reduced.current = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
  }, [])

  const onMove = (e) => {
    if (reduced.current || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    const mx = e.clientX - (r.left + r.width / 2)
    const my = e.clientY - (r.top + r.height / 2)
    ref.current.style.transform = `translate(${mx * 0.18}px, ${my * 0.25}px)`
  }

  const onLeave = () => {
    if (ref.current) ref.current.style.transform = ''
  }

  const sizeClass = large
    ? 'px-[26px] py-[15px] text-[15px]'
    : small
    ? 'px-[14px] py-[7px] text-[13px]'
    : 'px-[18px] py-[11px] text-[14px]'

  const variantStyle =
    variant === 'primary'
      ? {
          background: 'var(--accent)',
          color: 'var(--accent-ink)',
          boxShadow: '0 0 0 1px rgba(255,107,53,.35), 0 8px 30px -8px rgba(255,107,53,.55)',
        }
      : {
          background: 'transparent',
          color: 'var(--fg1)',
          border: '1px solid var(--border)',
        }

  const base = `inline-flex items-center gap-2 font-display font-semibold rounded-full cursor-pointer transition-all duration-[240ms] ease-[var(--ease-out-expo)] border border-transparent ${sizeClass}`

  const handlers = { onMouseMove: onMove, onMouseLeave: onLeave }
  const inner = (
    <>
      <span>{label}</span>
      <ArrowIcon />
    </>
  )

  if (to) {
    return (
      <Link ref={ref} to={to} className={base} style={variantStyle} {...handlers}>
        {inner}
      </Link>
    )
  }

  if (href) {
    return (
      <a ref={ref} href={href} className={base} style={variantStyle} {...handlers}>
        {inner}
      </a>
    )
  }

  return (
    <button ref={ref} type={type ?? 'button'} className={base} style={variantStyle} onClick={onClick} {...handlers}>
      {inner}
    </button>
  )
}
