import { Link } from 'react-router-dom'
import { STRINGS } from '../data/strings.js'

function RadarGraphic() {
  return (
    <div className="ea-radar-wrap" aria-hidden="true">
      <div className="ea-radar-glow" />
      <svg className="ea-radar-svg" viewBox="0 0 220 220" fill="none">
        <defs>
          <radialGradient id="ea-radar-fill" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#34d399" stopOpacity="0.16" />
            <stop offset="70%" stopColor="#10b981" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#064e3b" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="ea-sweep-grad" x1="110" y1="110" x2="180" y2="30" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#34d399" stopOpacity="0.05" />
            <stop offset="65%" stopColor="#34d399" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#6ee7b7" stopOpacity="0.48" />
          </linearGradient>
        </defs>

        <circle cx="110" cy="110" r="98" fill="url(#ea-radar-fill)" />
        <circle cx="110" cy="110" r="88" stroke="#34d399" strokeOpacity="0.28" strokeWidth="1.2" />
        <circle cx="110" cy="110" r="60" stroke="#34d399" strokeOpacity="0.28" strokeWidth="1.1" />
        <circle cx="110" cy="110" r="32" stroke="#34d399" strokeOpacity="0.3" strokeWidth="1.1" />

        <line x1="110" y1="22" x2="110" y2="198" stroke="#34d399" strokeOpacity="0.12" strokeWidth="1" />
        <line x1="22" y1="110" x2="198" y2="110" stroke="#34d399" strokeOpacity="0.12" strokeWidth="1" />

        <g className="ea-radar-sweep">
          <path d="M110 110 L110 22 A88 88 0 0 1 183 61 Z" fill="url(#ea-sweep-grad)" />
          <line x1="110" y1="110" x2="183" y2="61" stroke="#6ee7b7" strokeOpacity="0.55" strokeWidth="1.3" />
        </g>

        <circle cx="144" cy="154" r="6.5" fill="#ef4444" />
        <circle cx="144" cy="154" r="11" fill="#ef4444" fillOpacity="0.2" />
        <circle cx="67" cy="146" r="4.5" fill="#f59e0b" />
        <circle cx="67" cy="146" r="8.5" fill="#f59e0b" fillOpacity="0.18" />
        <circle cx="122" cy="70" r="3.8" fill="#86efac" fillOpacity="0.7" />
        <circle cx="110" cy="110" r="4.2" fill="#34d399" />
      </svg>
    </div>
  )
}

export default function About() {
  return (
    <div className="ea-about">
      <section className="ea-about-hero" aria-labelledby="about-title">
        <RadarGraphic />
        <div className="ea-about-hero-copy">
          <p className="ea-hero-eyebrow">{STRINGS.about.eyebrow}</p>
          <h1 id="about-title" className="ea-hero-title">
            {STRINGS.about.title}
          </h1>
          <p className="ea-hero-subtitle">{STRINGS.about.subtitle}</p>
        </div>
      </section>

      <div className="ea-highlights-row" role="list" aria-label="EarlyAlert highlights">
        {STRINGS.about.highlights.map((item) => (
          <div key={item.label} className="ea-highlight-card" role="listitem">
            <span className="ea-highlight-value">{item.value}</span>
            <span className="ea-highlight-label">{item.label}</span>
          </div>
        ))}
      </div>

      <section className="ea-section" aria-labelledby="mission-heading">
        <p className="ea-section-eyebrow">{STRINGS.about.missionEyebrow}</p>
        <h2 id="mission-heading" className="ea-section-title">
          {STRINGS.about.missionTitle}
        </h2>
        <div className="ea-stack-md">
          {STRINGS.about.missionCards.map((item) => (
            <article
              key={item.title}
              className={`ea-card ea-mission-card ea-mission-${item.tone}`}
            >
              <h3 className="ea-card-title">{item.title}</h3>
              <p className="ea-card-body">{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="ea-section" aria-labelledby="alert-logic-heading">
        <p className="ea-section-eyebrow">{STRINGS.about.alertEyebrow}</p>
        <h2 id="alert-logic-heading" className="ea-section-title">
          {STRINGS.about.alertSectionTitle}
        </h2>
        <p className="ea-section-intro">{STRINGS.about.alertSectionIntro}</p>

        <div className="ea-formula-grid">
          {STRINGS.about.formulaItems.map((item) => (
            <div key={item.term} className="ea-card ea-formula-card">
              <code className="ea-term-pill">{item.term}</code>
              <p className="ea-card-body">{item.desc}</p>
            </div>
          ))}
        </div>

        <ol className="ea-rule-list">
          {STRINGS.about.alertRules.map((row) => (
            <li key={row.key} className={`ea-rule-card ea-rule-${row.key}`}>
              <div className={`ea-rule-header ea-rule-header-${row.key}`}>
                {row.header}
              </div>
              <div className="ea-rule-body">
                <div className="ea-rule-track" aria-hidden="true">
                  <div
                    className={`ea-rule-fill ea-rule-fill-${row.key}`}
                    style={{ width: `${row.fillPercent}%` }}
                  />
                </div>
                <code className="ea-rule-code">{row.rule}</code>
                <p className="ea-rule-message">{row.message}</p>
                <p className="ea-rule-example">
                  {STRINGS.about.alertExamplePrefix} {row.example}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <div className="ea-amber-note" role="note">
          {STRINGS.about.thresholdsNote}
        </div>
      </section>

      <section className="ea-section" aria-labelledby="data-stored-heading">
        <p className="ea-section-eyebrow">{STRINGS.about.dataEyebrow}</p>
        <h2 id="data-stored-heading" className="ea-section-title">
          {STRINGS.about.dataSectionTitle}
        </h2>
        <p className="ea-section-intro">{STRINGS.about.dataSectionIntro}</p>

        <div className="ea-data-grid">
          <div className="ea-card ea-data-card">
            <h3 className="ea-card-title ea-title-with-mark">
              <span aria-hidden="true">✓</span> {STRINGS.about.storedTitle}
            </h3>
            <ul className="ea-bullet-list">
              {STRINGS.about.dataItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="ea-card ea-data-card">
            <h3 className="ea-card-title ea-title-with-mark">
              <span aria-hidden="true">✕</span> {STRINGS.about.notStoredTitle}
            </h3>
            <ul className="ea-bullet-list">
              {STRINGS.about.notStoredItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="ea-card ea-security-card">
          <h3 className="ea-card-title">{STRINGS.about.securityCalloutTitle}</h3>
          <p className="ea-card-body">
            {STRINGS.about.securityCalloutPrefix}{' '}
            <code className="ea-inline-code">submit_report</code>{' '}
            {STRINGS.about.securityCalloutMiddle}{' '}
            <code className="ea-inline-code">get_area_summary</code>{' '}
            {STRINGS.about.securityCalloutSuffix}
          </p>
        </div>
      </section>

      <section className="ea-section" aria-labelledby="limits-heading">
        <p className="ea-section-eyebrow">{STRINGS.about.limitsEyebrow}</p>
        <h2 id="limits-heading" className="ea-section-title">
          {STRINGS.about.limitsSectionTitle}
        </h2>

        <div className="ea-card">
          <h3 className="ea-card-title">{STRINGS.about.limitsTitle}</h3>
          <ul className="ea-bullet-list ea-list-spaced">
            {STRINGS.about.limitsItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="ea-card">
          <h3 className="ea-card-title">{STRINGS.about.roadmapTitle}</h3>
          <ul className="ea-roadmap-chips">
            {STRINGS.about.roadmapItems.map((item) => (
              <li key={item} className="ea-roadmap-chip">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="ea-section" aria-labelledby="faq-heading">
        <p className="ea-section-eyebrow">{STRINGS.about.faqEyebrow}</p>
        <h2 id="faq-heading" className="ea-section-title">
          {STRINGS.about.faqTitle}
        </h2>

        <div className="ea-faq-list">
          {STRINGS.about.faqs.map((faq) => (
            <details key={faq.question} className="ea-faq-item">
              <summary className="ea-faq-question">{faq.question}</summary>
              <p className="ea-faq-answer">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <div className="ea-emergency-banner" role="note">
        <div className="ea-emergency-copy">
          <strong className="ea-emergency-title">
            {STRINGS.about.emergencyTitle}
          </strong>
          <p className="ea-emergency-body">{STRINGS.about.emergencyNote}</p>
        </div>
        <a href="tel:112" className="btn btn-emergency">
          {STRINGS.app.emergencyShortcut}
        </a>
      </div>

      <div className="ea-cta-row">
        <Link to="/report" className="btn ea-btn-primary btn-lg">
          {STRINGS.home.reportButton}
        </Link>
        <Link to="/tips" className="btn ea-btn-secondary">
          {STRINGS.tips.title}
        </Link>
        <Link to="/" className="btn ea-btn-secondary">
          {STRINGS.about.checkAreaButton}
        </Link>
      </div>
    </div>
  )
}
