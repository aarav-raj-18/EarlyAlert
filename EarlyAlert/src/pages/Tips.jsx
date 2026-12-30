import { Link } from 'react-router-dom'
import TipsList from '../components/TipsList.jsx'
import { STRINGS } from '../data/strings.js'
import { TIPS } from '../data/tips.js'

export default function Tips() {
  return (
    <div className="page tips-page">
      <div className="page-header">
        <p className="eyebrow">{STRINGS.tips.eyebrow}</p>
        <h1 className="page-title">{STRINGS.tips.title}</h1>
        <p className="page-subtitle">{STRINGS.tips.subtitle}</p>
      </div>

      <TipsList tips={TIPS} />

      <div className="card note-card">
        <p className="note-text">{STRINGS.tips.doctorReviewNote}</p>
        <Link to="/report" className="btn btn-primary">
          {STRINGS.tips.ctaButton}
        </Link>
      </div>
    </div>
  )
}
