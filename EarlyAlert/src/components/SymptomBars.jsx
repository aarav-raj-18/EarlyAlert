import { SYMPTOM_BY_KEY } from '../data/symptoms.js'

export default function SymptomBars({ entries = [] }) {
  if (!entries.length) return null

  const maxCount = Math.max(...entries.map(([, count]) => count), 1)

  return (
    <ul className="symptom-bars" aria-label="Symptom report counts for the last 24 hours">
      {entries.map(([key, count]) => {
        const meta = SYMPTOM_BY_KEY[key]
        const label = meta ? meta.label : key
        const isEmergency = meta?.tipGroup === 'emergency'
        const widthPercent = Math.max(Math.round((count / maxCount) * 100), 4)

        return (
          <li key={key} className="symptom-bar-item">
            <div className="symptom-bar-header">
              <span className="symptom-bar-label">
                {label}
                {isEmergency && (
                  <span className="symptom-urgent-tag">Urgent</span>
                )}
              </span>
              <span className="symptom-bar-count" aria-label={`${count} reports`}>
                {count}
              </span>
            </div>
            <div className="symptom-bar-track" aria-hidden="true">
              <div
                className={`symptom-bar-fill${isEmergency ? ' symptom-bar-fill-emergency' : ''}`}
                style={{ width: `${widthPercent}%` }}
              />
            </div>
          </li>
        )
      })}
    </ul>
  )
}
