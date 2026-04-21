// about.jsx
function AboutPage() {
  return (
    <>
      <section className="fd-page-head">
        <div className="fd-page-head-inner">
          <div className="fd-eyebrow">— About</div>
          <h1 className="fd-page-title">Two people. <span className="fd-accent-soft">One project at a time.</span></h1>
          <p className="fd-page-sub">We started Fire Dolphin because the sites we wanted to build weren't getting built at agencies. So we built a smaller shop.</p>
        </div>
      </section>

      <section className="fd-section" data-screen-label="Story">
        <div className="fd-about-grid">
          <div className="fd-about-body">
            <p>Fire Dolphin is a two-person web design and hosting studio with a desk in Lisbon and another in New York. We met at a former agency, left within a month of each other, and started the studio in February 2026.</p>
            <p>We pick up one project at a time. The founder we talk to on week one is the same person who ships the site on week six. That's the whole pitch.</p>
            <p>We write our own code. We draw our own type. We don't subcontract design. We don't use AI to generate final visuals. And we tell you the price before you get on a call.</p>
          </div>
          <div className="fd-about-stats">
            <div><div className="fd-stat-big">2</div><div className="fd-stat-label">— People</div></div>
            <div><div className="fd-stat-big">6</div><div className="fd-stat-label">— Sites shipped</div></div>
            <div><div className="fd-stat-big">100%</div><div className="fd-stat-label">— On time</div></div>
            <div><div className="fd-stat-big">Q3'26</div><div className="fd-stat-label">— Booking</div></div>
          </div>
        </div>
      </section>

      <section className="fd-section" data-screen-label="Team" style={{ borderTop: '1px solid var(--border)' }}>
        <header className="fd-section-head">
          <div className="fd-eyebrow">— The studio</div>
          <h2 className="fd-h2">Mara and Teo.</h2>
        </header>
        <div className="fd-team">
          <div className="fd-person">
            <div className="fd-person-avatar">MO</div>
            <h3 className="fd-person-name">Mara Oshiro</h3>
            <div className="fd-person-role">— Design · Lisbon</div>
            <p className="fd-person-bio">Design lead. Eight years across Stripe-adjacent agencies, then one year at a failed seed-stage product. Draws custom type when the project wants it, and a lot of the time the project wants it.</p>
          </div>
          <div className="fd-person">
            <div className="fd-person-avatar">TV</div>
            <h3 className="fd-person-name">Teo Vance</h3>
            <div className="fd-person-role">— Engineering · New York</div>
            <p className="fd-person-bio">Build lead. Ten years writing JavaScript for other people, three years as a staff engineer at a seed-stage devtools company. Ships fast. Deletes more code than he writes.</p>
          </div>
        </div>
      </section>

      <section className="fd-section" data-screen-label="Principles" style={{ borderTop: '1px solid var(--border)' }}>
        <header className="fd-section-head">
          <div className="fd-eyebrow">— How we work</div>
          <h2 className="fd-h2">Four principles. <span className="fd-accent-soft">That's it.</span></h2>
        </header>
        <div className="fd-svc-list">
          {[
            ['01','One project at a time','When we start your site, yours is the only site. We finish before we start another.'],
            ['02','Fixed scope, fixed price','We quote the whole job up front. If the work grows, we quote the delta before we touch it.'],
            ['03','No templates. No stock','Every pixel is drawn for you. If we are tempted to reach for a stock photo, we ask for a budget to hire a photographer instead.'],
            ['04','Ship on time','Six projects, all shipped on the agreed date. We will miss other things before we miss your launch.'],
          ].map(([n,t,b]) => (
            <div key={n} className="fd-svc" style={{ cursor: 'default' }}>
              <div className="fd-svc-num">{n}</div>
              <div className="fd-svc-body">
                <h3 className="fd-svc-title"><span>{t}</span></h3>
                <p className="fd-svc-blurb">{b}</p>
              </div>
              <div />
            </div>
          ))}
        </div>
      </section>
      <FinalCTA />
    </>
  );
}
Object.assign(window, { AboutPage });
