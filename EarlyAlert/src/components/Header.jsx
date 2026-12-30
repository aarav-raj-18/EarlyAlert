import { Link, NavLink } from 'react-router-dom'
import { STRINGS } from '../data/strings.js'
import { useAuthSession } from '../lib/auth.js'

const BASE_NAV_ITEMS = [
  { to: '/', label: STRINGS.app.nav.home, end: true },
  { to: '/report', label: STRINGS.app.nav.report },
  { to: '/tips', label: STRINGS.app.nav.tips },
  { to: '/about', label: STRINGS.app.nav.about },
]

export default function Header() {
  const { user } = useAuthSession()
  const navItems = [
    ...BASE_NAV_ITEMS,
    user
      ? { to: '/portal', label: STRINGS.app.nav.portal }
      : { to: '/login', label: STRINGS.app.nav.login },
  ]

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="brand" aria-label={STRINGS.app.name}>
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
              <path
                d="M12 2.5L4.5 5.8V11.2C4.5 16.2 7.7 20.6 12 22C16.3 20.6 19.5 16.2 19.5 11.2V5.8L12 2.5Z"
                fill="currentColor"
                fillOpacity="0.18"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              <path
                d="M7.5 12H10L11.2 9L13.2 15L14.5 12H16.5"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span className="brand-text">{STRINGS.app.name}</span>
        </Link>

        <nav className="site-nav" aria-label="Primary navigation">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `nav-link${isActive ? ' nav-link-active' : ''}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}
