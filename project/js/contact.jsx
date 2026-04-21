// contact.jsx — full contact form
function ContactPage() {
  const [form, setForm] = React.useState({ name:'', email:'', company:'', phone:'', timeline:'', heard:'', message:'' });
  const [sent, setSent] = React.useState(false);
  const [err, setErr] = React.useState({});
  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));
  const onSubmit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!form.name.trim()) errs.name = 'Required';
    if (!form.email.includes('@')) errs.email = 'Valid email required';
    if (!form.message.trim() || form.message.trim().length < 20) errs.message = 'Tell us a little more (20+ chars)';
    setErr(errs);
    if (Object.keys(errs).length === 0) setSent(true);
  };
  return (
    <>
      <section className="fd-page-head">
        <div className="fd-page-head-inner">
          <div className="fd-eyebrow">— Book a call</div>
          <h1 className="fd-page-title">Tell us about the <span className="fd-accent">project.</span></h1>
          <p className="fd-page-sub">30-minute intro call. No sales pitch. If we're not the right shop, we'll tell you who is.</p>
          <div className="fd-meta-row">
            <span className="fd-meta-pill"><span className="fd-live-dot" /> Replies within 1 working day</span>
            <span>·</span><span>Booking Q3 2026</span>
            <span>·</span><span>4 slots</span>
          </div>
        </div>
      </section>

      <section className="fd-section" data-screen-label="Contact form">
        <div className="fd-form-wrap">
          <aside className="fd-form-aside">
            <div className="fd-form-aside-item">
              <div className="fd-form-aside-label">— Email</div>
              <div className="fd-form-aside-val">hello@firedolph.in</div>
            </div>
            <div className="fd-form-aside-item">
              <div className="fd-form-aside-label">— Response time</div>
              <div className="fd-form-aside-val">Within 1 working day</div>
            </div>
            <div className="fd-form-aside-item">
              <div className="fd-form-aside-label">— Timezones</div>
              <div className="fd-form-aside-val">Lisbon (WET) · New York (ET)</div>
            </div>
            <div className="fd-form-aside-item">
              <div className="fd-form-aside-label">— Starting at</div>
              <div className="fd-form-aside-val">$12,000 · 3 weeks</div>
            </div>
            <div className="fd-form-aside-item">
              <div className="fd-form-aside-label">— Not a fit if</div>
              <div className="fd-form-aside-val" style={{ fontSize: 14, color: 'var(--fg3)', lineHeight: 1.5 }}>You need it in two weeks. You want a template customised. Budget under $10k.</div>
            </div>
          </aside>

          {sent ? (
            <div className="fd-form-success">
              <div style={{ width: 48, height: 48, borderRadius: '50%', background: 'color-mix(in oklab, #3DDC84 20%, transparent)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#3DDC84" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12l6 6L20 6"/></svg>
              </div>
              <h3>Got it.</h3>
              <p>We'll be in touch at <b style={{ color: 'var(--fg1)' }}>{form.email}</b> within one working day.</p>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--fg4)', letterSpacing: '.06em', marginTop: 8 }}>REF · FD-{Date.now().toString(36).toUpperCase().slice(-6)}</div>
            </div>
          ) : (
            <form className="fd-form" onSubmit={onSubmit} noValidate>
              <div className="fd-field--row">
                <div className="fd-field">
                  <label className="fd-label" htmlFor="f-name">Name<span className="fd-req">*</span></label>
                  <input id="f-name" className="fd-input-full" value={form.name} onChange={set('name')} placeholder="Jordan Chen" />
                  {err.name && <span style={{ color: 'var(--danger)', fontSize: 12, fontFamily: 'var(--font-mono)' }}>{err.name}</span>}
                </div>
                <div className="fd-field">
                  <label className="fd-label" htmlFor="f-email">Email<span className="fd-req">*</span></label>
                  <input id="f-email" type="email" className="fd-input-full" value={form.email} onChange={set('email')} placeholder="jordan@company.com" />
                  {err.email && <span style={{ color: 'var(--danger)', fontSize: 12, fontFamily: 'var(--font-mono)' }}>{err.email}</span>}
                </div>
              </div>
              <div className="fd-field--row">
                <div className="fd-field">
                  <label className="fd-label" htmlFor="f-company">Company</label>
                  <input id="f-company" className="fd-input-full" value={form.company} onChange={set('company')} placeholder="Magma Studios" />
                </div>
                <div className="fd-field">
                  <label className="fd-label" htmlFor="f-phone">Phone</label>
                  <input id="f-phone" type="tel" className="fd-input-full" value={form.phone} onChange={set('phone')} placeholder="+1 555 0128" />
                </div>
              </div>
              <div className="fd-field--row">
                <div className="fd-field">
                  <label className="fd-label" htmlFor="f-timeline">Timeline</label>
                  <select id="f-timeline" className="fd-select" value={form.timeline} onChange={set('timeline')}>
                    <option value="">Select a window</option>
                    <option>ASAP · next 6 weeks</option>
                    <option>Q3 2026 · Jul–Sep</option>
                    <option>Q4 2026 · Oct–Dec</option>
                    <option>2027 · flexible</option>
                    <option>Just exploring</option>
                  </select>
                </div>
                <div className="fd-field">
                  <label className="fd-label" htmlFor="f-heard">How did you hear about us?</label>
                  <select id="f-heard" className="fd-select" value={form.heard} onChange={set('heard')}>
                    <option value="">Select one</option>
                    <option>Referral · existing client</option>
                    <option>Referral · a friend</option>
                    <option>Twitter / X</option>
                    <option>Read.cv</option>
                    <option>Search engine</option>
                    <option>AI assistant (ChatGPT, Claude)</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>
              <div className="fd-field">
                <label className="fd-label" htmlFor="f-msg">Project description<span className="fd-req">*</span></label>
                <textarea id="f-msg" className="fd-textarea" value={form.message} onChange={set('message')} placeholder="What are you building? What's the company? What does winning look like?" />
                {err.message && <span style={{ color: 'var(--danger)', fontSize: 12, fontFamily: 'var(--font-mono)' }}>{err.message}</span>}
              </div>
              <div className="fd-form-foot">
                <div className="fd-form-note">We read every message personally. No auto-replies.</div>
                <MagneticButton label="Send message" variant="primary" type="submit" large />
              </div>
            </form>
          )}
        </div>
      </section>

      <section className="fd-section" style={{ borderTop: '1px solid var(--border)' }} data-screen-label="Contact FAQ">
        <header className="fd-section-head">
          <div className="fd-eyebrow">— Before you write</div>
          <h2 className="fd-h2">A few things that save us both time.</h2>
        </header>
        <FAQ items={[
          { q: 'What should I include in the first message?', a: 'Company name, what you are building, a rough budget range, and when you would want to launch. A link to the current site (if any) helps. Two paragraphs is plenty.' },
          { q: 'What if my budget is under $12,000?', a: 'We are not the right shop. We recommend Framer or a template from a designer on Read.cv at that budget — tell us the constraints and we will point you to someone specific.' },
          { q: 'Do you take NDAs?', a: 'Yes, for anything beyond a first call. We use a mutual NDA we can send over.' },
          { q: 'Do you work in-person?', a: 'Rarely. Most engagements are fully async across Lisbon and NYC hours. We can do one on-site kickoff if your team prefers.' },
        ]} />
      </section>
    </>
  );
}
Object.assign(window, { ContactPage });
