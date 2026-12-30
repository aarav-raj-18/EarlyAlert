import { Link } from 'react-router-dom'
import PincodeSearch from '../components/PincodeSearch.jsx'
import { STRINGS } from '../data/strings.js'

export default function Home() {
  return (
    <div className="page home-page">
      <section className="hero-card">
        <p className="eyebrow">{STRINGS.home.eyebrow}</p>
        <h1 className="hero-title">{STRINGS.home.headline}</h1>
        <p className="hero-subtitle">{STRINGS.home.subtitle}</p>

        <div className="hero-actions">
          <Link to="/report" className="btn btn-primary btn-lg">
            {STRINGS.home.reportButton}
          </Link>
        </div>

        <p className="privacy-pill">
          <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
            <path
              d="M10 2.5L4 5V9.8C4 13.7 6.6 17.2 10 18.2C13.4 17.2 16 13.7 16 9.8V5L10 2.5Z"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <path
              d="M7.3 10L9.2 11.9L12.9 8.1"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>{STRINGS.home.privacyLine}</span>
        </p>
      </section>

      <section className="card search-card" aria-labelledby="search-area-heading">
        <h2 id="search-area-heading" className="section-title">
          {STRINGS.home.searchTitle}
        </h2>
        <p className="section-subtitle">{STRINGS.home.searchDescription}</p>
        <PincodeSearch />

        <div className="demo-pins">
          <span className="demo-pins-label">
            {STRINGS.home.demoHintTitle} ({STRINGS.home.demoHintSubtitle})
          </span>
          <div className="demo-pins-list">
            {STRINGS.home.demoPins.map((item) => (
              <Link
                key={item.pin}
                to={`/area/${item.pin}`}
                className="demo-pin-link"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="info-section" aria-labelledby="how-heading">
        <h2 id="how-heading" className="section-title">
          {STRINGS.home.howItWorksTitle}
        </h2>
        <div className="card-grid">
          {STRINGS.home.steps.map((step, index) => (
            <article key={step.title} className="info-card">
              <span className="step-number" aria-hidden="true">
                {index + 1}
              </span>
              <h3 className="info-card-title">{step.title}</h3>
              <p className="info-card-body">{step.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="info-section" aria-labelledby="audience-heading">
        <h2 id="audience-heading" className="section-title">
          {STRINGS.home.whoUsesTitle}
        </h2>
        <div className="card-grid">
          {STRINGS.home.audiences.map((item) => (
            <article key={item.title} className="info-card">
              <h3 className="info-card-title">{item.title}</h3>
              <p className="info-card-body">{item.body}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
