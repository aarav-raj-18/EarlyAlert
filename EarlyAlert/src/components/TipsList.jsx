import { STRINGS } from '../data/strings.js'

const GROUP_ICONS = {
  emergency: (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true">
      <path
        d="M12 3.5L21 19.5H3L12 3.5Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M12 9.5V14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <circle cx="12" cy="16.8" r="1.1" fill="currentColor" />
    </svg>
  ),
  fever: (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true">
      <path
        d="M14 14.5V5.5C14 4.1 12.9 3 11.5 3C10.1 3 9 4.1 9 5.5V14.5C7.8 15.3 7 16.7 7 18.2C7 20.6 9 22.5 11.5 22.5C14 22.5 16 20.6 16 18.2C16 16.7 15.2 15.3 14 14.5Z"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <circle cx="11.5" cy="18.1" r="1.8" fill="currentColor" />
    </svg>
  ),
  respiratory: (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true">
      <path
        d="M12 4V11M12 11C12 11 9.5 11 7.5 12.5C5.5 14 4.5 16.5 5 18.8C5.3 20.2 6.8 20.5 8 19.8C9.8 18.8 10.5 17 10.5 14.5M12 11C12 11 14.5 11 16.5 12.5C18.5 14 19.5 16.5 19 18.8C18.7 20.2 17.2 20.5 16 19.8C14.2 18.8 13.5 17 13.5 14.5"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  stomach: (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true">
      <path
        d="M12 3.5C12 3.5 6.5 10.2 6.5 14.5C6.5 17.8 9 20.5 12 20.5C15 20.5 17.5 17.8 17.5 14.5C17.5 10.2 12 3.5 12 3.5Z"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path d="M9.5 15C9.8 16.4 10.7 17.3 12 17.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  ),
  skin: (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true">
      <path
        d="M12 3L5 6.5V12C5 16.5 8 20.3 12 21.5C16 20.3 19 16.5 19 12V6.5L12 3Z"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path d="M9.5 12L11.2 13.7L14.8 10" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
}

export default function TipsList({ tips = [], showSymptomTags = true }) {
  if (!tips.length) return null

  return (
    <div className="tips-list">
      {tips.map((tip) => {
        const isEmergency = tip.severity === 'emergency'
        return (
          <article
            key={tip.group}
            className={`tip-card${isEmergency ? ' tip-card-emergency' : ''}`}
          >
            <div className="tip-card-header">
              <span
                className={`tip-icon${isEmergency ? ' tip-icon-emergency' : ''}`}
              >
                {GROUP_ICONS[tip.group] || GROUP_ICONS.skin}
              </span>
              <div>
                <h3 className="tip-title">{tip.title}</h3>
                {showSymptomTags && tip.symptoms?.length > 0 && (
                  <p className="tip-symptoms">{tip.symptoms.join(' · ')}</p>
                )}
              </div>
            </div>

            {tip.bullets?.length ? (
              <ul className="tip-bullets">
                {tip.bullets.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            ) : (
              <p className="tip-text">{tip.text}</p>
            )}

            {isEmergency && (
              <a href="tel:112" className="btn btn-emergency tip-call-btn">
                {STRINGS.app.emergencyShortcut}
              </a>
            )}
          </article>
        )
      })}
    </div>
  )
}
