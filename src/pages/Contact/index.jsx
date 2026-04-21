import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { MagneticButton } from '../../components/MagneticButton'
import { FAQ } from '../../components/FAQ'

const CONTACT_FAQ = [
  { q: 'What should I include in the first message?', a: 'Company name, what you are building, a rough budget range, and when you would want to launch. A link to the current site (if any) helps. Two paragraphs is plenty.' },
  { q: 'What if my budget is under $12,000?', a: "We are not the right shop. We recommend Framer or a template from a designer on Read.cv at that budget — tell us the constraints and we will point you to someone specific." },
  { q: 'Do you take NDAs?', a: 'Yes, for anything beyond a first call. We use a mutual NDA we can send over.' },
  { q: 'Do you work in-person?', a: 'Rarely. Most engagements are fully async across Lisbon and NYC hours. We can do one on-site kickoff if your team prefers.' },
]

const ASIDE_ITEMS = [
  ['— Email', 'hello@firedolph.in'],
  ['— Response time', 'Within 1 working day'],
  ['— Timezones', 'Lisbon (WET) · New York (ET)'],
  ['— Starting at', '$12,000 · 3 weeks'],
]

function FormField({ label, required, error, children }) {
  return (
    <div className="flex flex-col gap-2">
      <label className="font-mono text-[11px] tracking-[0.14em] uppercase" style={{ color: 'var(--fg4)' }}>
        {label}
        {required && <span className="ml-1" style={{ color: 'var(--accent)' }}>*</span>}
      </label>
      {children}
      {error && <span className="font-mono text-[12px]" style={{ color: 'var(--danger)' }}>{error}</span>}
    </div>
  )
}

const inputBase = {
  background: 'var(--bg)',
  border: '1px solid var(--border)',
  borderRadius: 8,
  padding: '14px 16px',
  color: 'var(--fg1)',
  fontSize: 15,
  outline: 'none',
  width: '100%',
  fontFamily: 'var(--font-body)',
  transition: 'border-color 160ms, box-shadow 160ms',
}

function StyledInput({ value, onChange, placeholder, type = 'text', id, hasError }) {
  const [focused, setFocused] = useState(false)
  return (
    <input
      id={id}
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      style={{
        ...inputBase,
        borderColor: hasError ? 'var(--danger)' : focused ? 'var(--accent)' : 'var(--border)',
        boxShadow: focused ? '0 0 0 3px rgba(255,107,53,.18)' : 'none',
      }}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
    />
  )
}

function StyledTextarea({ value, onChange, placeholder, id, hasError }) {
  const [focused, setFocused] = useState(false)
  return (
    <textarea
      id={id}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      style={{
        ...inputBase,
        minHeight: 140,
        resize: 'vertical',
        lineHeight: 1.5,
        borderColor: hasError ? 'var(--danger)' : focused ? 'var(--accent)' : 'var(--border)',
        boxShadow: focused ? '0 0 0 3px rgba(255,107,53,.18)' : 'none',
      }}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
    />
  )
}

function StyledSelect({ value, onChange, id, children }) {
  const [focused, setFocused] = useState(false)
  return (
    <select
      id={id}
      value={value}
      onChange={onChange}
      style={{
        ...inputBase,
        appearance: 'none',
        backgroundImage: "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'><path d='M3 4.5L6 7.5L9 4.5' stroke='%23FF6B35' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round' fill='none'/></svg>\")",
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'right 16px center',
        paddingRight: 44,
        cursor: 'pointer',
        borderColor: focused ? 'var(--accent)' : 'var(--border)',
        boxShadow: focused ? '0 0 0 3px rgba(255,107,53,.18)' : 'none',
      }}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
    >
      {children}
    </select>
  )
}

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', company: '', phone: '', timeline: '', heard: '', message: '' })
  const [sent, setSent] = useState(false)
  const [err, setErr] = useState({})

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }))

  const onSubmit = (e) => {
    e.preventDefault()
    const errs = {}
    if (!form.name.trim()) errs.name = 'Required'
    if (!form.email.includes('@')) errs.email = 'Valid email required'
    if (!form.message.trim() || form.message.trim().length < 20) errs.message = 'Tell us a little more (20+ chars)'
    setErr(errs)
    if (Object.keys(errs).length === 0) setSent(true)
  }

  return (
    <>
      <Helmet>
        <title>Contact — Fire Dolphin · Book a call</title>
        <meta name="description" content="30-minute intro call. No sales pitch. Tell us about your project and we'll be in touch within one working day." />
        <link rel="canonical" href="https://firedolph.in/contact" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ContactPage",
          "name": "Contact Fire Dolphin",
          "url": "https://firedolph.in/contact",
        })}</script>
      </Helmet>

      {/* Page header */}
      <section className="pt-[120px] pb-16 px-6 max-w-8xl mx-auto border-b border-fd-border">
        <div className="flex flex-col gap-5 max-w-[900px]">
          <div className="font-mono text-[12px] tracking-[0.18em] uppercase font-medium" style={{ color: 'var(--accent)' }}>— Book a call</div>
          <h1
            className="font-display font-medium m-0"
            style={{ fontSize: 'clamp(2.5rem, 1.5rem + 4vw, 5rem)', letterSpacing: '-0.035em', lineHeight: 1, color: 'var(--fg1)', textWrap: 'balance' }}
          >
            Tell us about the{' '}
            <span style={{ color: 'var(--accent)' }}>project.</span>
          </h1>
          <p className="text-[20px] leading-[1.5] m-0 max-w-[640px]" style={{ color: 'var(--fg2)' }}>
            30-minute intro call. No sales pitch. If we're not the right shop, we'll tell you who is.
          </p>
          <div className="flex gap-[10px] items-center flex-wrap font-mono text-[11px] tracking-[0.1em]" style={{ color: 'var(--fg4)' }}>
            <span className="inline-flex items-center gap-2 px-[10px] py-1 rounded-full border border-fd-border bg-fd-bg-elevated">
              <span className="w-2 h-2 rounded-full animate-pulse-dot" style={{ background: 'var(--success)', boxShadow: '0 0 12px var(--success)' }} />
              Replies within 1 working day
            </span>
            <span>·</span><span>Booking Q3 2026</span>
            <span>·</span><span>4 slots</span>
          </div>
        </div>
      </section>

      {/* Form section */}
      <section className="py-[120px] px-6 max-w-8xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-[0.9fr_1.1fr] gap-14 items-start">
          {/* Aside */}
          <aside className="flex flex-col gap-6 md:sticky md:top-[100px]">
            {ASIDE_ITEMS.map(([label, val]) => (
              <div key={label} className="flex flex-col gap-1">
                <div className="font-mono text-[11px] tracking-[0.14em] uppercase" style={{ color: 'var(--fg4)' }}>{label}</div>
                <div className="font-display font-medium text-[16px] tracking-[-0.005em]" style={{ color: 'var(--fg1)' }}>{val}</div>
              </div>
            ))}
            <div className="flex flex-col gap-1">
              <div className="font-mono text-[11px] tracking-[0.14em] uppercase" style={{ color: 'var(--fg4)' }}>— Not a fit if</div>
              <div className="text-[14px] leading-[1.5]" style={{ color: 'var(--fg3)' }}>
                You need it in two weeks. You want a template customised. Budget under $10k.
              </div>
            </div>
          </aside>

          {/* Form or success */}
          {sent ? (
            <div
              className="rounded-2xl p-8 text-center flex flex-col gap-3 items-center"
              style={{
                background: 'color-mix(in oklab, #3DDC84 10%, var(--bg-elevated))',
                border: '1px solid color-mix(in oklab, #3DDC84 40%, transparent)',
              }}
            >
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center"
                style={{ background: 'color-mix(in oklab, #3DDC84 20%, transparent)' }}
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#3DDC84" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 12l6 6L20 6" />
                </svg>
              </div>
              <h3 className="font-display font-medium text-[24px] m-0" style={{ color: 'var(--fg1)' }}>Got it.</h3>
              <p className="m-0" style={{ color: 'var(--fg3)' }}>
                We'll be in touch at <b style={{ color: 'var(--fg1)' }}>{form.email}</b> within one working day.
              </p>
              <div className="font-mono text-[11px] tracking-[0.06em] mt-2" style={{ color: 'var(--fg4)' }}>
                REF · FD-{Date.now().toString(36).toUpperCase().slice(-6)}
              </div>
            </div>
          ) : (
            <form
              className="flex flex-col gap-5 border border-fd-border rounded-3xl p-10 bg-fd-bg-elevated"
              onSubmit={onSubmit}
              noValidate
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField label="Name" required error={err.name}>
                  <StyledInput id="f-name" value={form.name} onChange={set('name')} placeholder="Jordan Chen" hasError={!!err.name} />
                </FormField>
                <FormField label="Email" required error={err.email}>
                  <StyledInput id="f-email" type="email" value={form.email} onChange={set('email')} placeholder="jordan@company.com" hasError={!!err.email} />
                </FormField>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField label="Company">
                  <StyledInput id="f-company" value={form.company} onChange={set('company')} placeholder="Magma Studios" />
                </FormField>
                <FormField label="Phone">
                  <StyledInput id="f-phone" type="tel" value={form.phone} onChange={set('phone')} placeholder="+1 555 0128" />
                </FormField>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField label="Timeline">
                  <StyledSelect id="f-timeline" value={form.timeline} onChange={set('timeline')}>
                    <option value="">Select a window</option>
                    <option>ASAP · next 6 weeks</option>
                    <option>Q3 2026 · Jul–Sep</option>
                    <option>Q4 2026 · Oct–Dec</option>
                    <option>2027 · flexible</option>
                    <option>Just exploring</option>
                  </StyledSelect>
                </FormField>
                <FormField label="How did you hear about us?">
                  <StyledSelect id="f-heard" value={form.heard} onChange={set('heard')}>
                    <option value="">Select one</option>
                    <option>Referral · existing client</option>
                    <option>Referral · a friend</option>
                    <option>Twitter / X</option>
                    <option>Read.cv</option>
                    <option>Search engine</option>
                    <option>AI assistant (ChatGPT, Claude)</option>
                    <option>Other</option>
                  </StyledSelect>
                </FormField>
              </div>
              <FormField label="Project description" required error={err.message}>
                <StyledTextarea
                  id="f-msg"
                  value={form.message}
                  onChange={set('message')}
                  placeholder="What are you building? What's the company? What does winning look like?"
                  hasError={!!err.message}
                />
              </FormField>
              <div className="flex items-center justify-between gap-4 mt-2 flex-wrap">
                <div className="font-mono text-[11px] tracking-[0.06em]" style={{ color: 'var(--fg4)' }}>
                  We read every message personally. No auto-replies.
                </div>
                <MagneticButton label="Send message" variant="primary" type="submit" large />
              </div>
            </form>
          )}
        </div>
      </section>

      {/* Contact FAQ */}
      <section className="py-[120px] px-6 max-w-8xl mx-auto border-t border-fd-border">
        <header className="flex flex-col gap-4 mb-14 max-w-[780px]">
          <div className="font-mono text-[12px] tracking-[0.18em] uppercase font-medium" style={{ color: 'var(--accent)' }}>— Before you write</div>
          <h2 className="font-display font-medium m-0" style={{ fontSize: 'clamp(2rem, 1.2rem + 2.4vw, 3.75rem)', letterSpacing: '-0.03em', lineHeight: 1.02, color: 'var(--fg1)' }}>
            A few things that save us both time.
          </h2>
        </header>
        <FAQ items={CONTACT_FAQ} />
      </section>
    </>
  )
}
