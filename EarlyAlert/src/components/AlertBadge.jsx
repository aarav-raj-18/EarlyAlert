import { STRINGS } from '../data/strings.js'

const LEVEL_ICONS = {
  no_data: (
    <svg viewBox="0 0 20 20" width="18" height="18" fill="none" aria-hidden="true">
      <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.9" />
      <path d="M10 9V14" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
      <circle cx="10" cy="6.2" r="1.1" fill="currentColor" />
    </svg>
  ),
  low: (
    <svg viewBox="0 0 20 20" width="18" height="18" fill="none" aria-hidden="true">
      <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.9" />
      <path
        d="M6.5 10.3L8.9 12.7L13.7 7.6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  medium: (
    <svg viewBox="0 0 20 20" width="18" height="18" fill="none" aria-hidden="true">
      <path
        d="M10 2.6L18 16.5H2L10 2.6Z"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path d="M10 8V11.8" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
      <circle cx="10" cy="14.2" r="1" fill="currentColor" />
    </svg>
  ),
  high: (
    <svg viewBox="0 0 20 20" width="18" height="18" fill="none" aria-hidden="true">
      <path
        d="M6.8 2.5H13.2L17.5 6.8V13.2L13.2 17.5H6.8L2.5 13.2V6.8L6.8 2.5Z"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path d="M10 6.5V11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <circle cx="10" cy="13.8" r="1.1" fill="currentColor" />
    </svg>
  ),
}

export default function AlertBadge({ level = 'no_data', size = 'md' }) {
  const safeLevel = STRINGS.dashboard.levels[level] ? level : 'no_data'
  const meta = STRINGS.dashboard.levels[safeLevel]

  return (
    <span
      className={`alert-badge alert-badge-${safeLevel} alert-badge-${size}`}
      role="status"
    >
      <span className="alert-badge-icon">{LEVEL_ICONS[safeLevel]}</span>
      <span className="alert-badge-label">{meta.label}</span>
    </span>
  )
}
