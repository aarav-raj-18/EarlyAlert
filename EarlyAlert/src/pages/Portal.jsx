import { useCallback, useEffect, useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import AlertBadge from '../components/AlertBadge.jsx'
import { STRINGS } from '../data/strings.js'
import { useAuthSession } from '../lib/auth.js'
import { isSupabaseConfigured, supabase } from '../lib/supabase.js'

const MONITORED_PINCODES = ['800001', '800002', '800003', '800004']

export default function Portal() {
  const navigate = useNavigate()
  const { user, loading: authLoading } = useAuthSession()

  const [summaries, setSummaries] = useState([])
  const [status, setStatus] = useState('loading') // loading | ready | error
  const [refreshing, setRefreshing] = useState(false)
  const [signingOut, setSigningOut] = useState(false)

  const loadSummaries = useCallback(async (isManual = false) => {
    if (!isSupabaseConfigured || !supabase) {
      setStatus('error')
      return
    }

    if (isManual) {
      setRefreshing(true)
    } else {
      setStatus('loading')
    }

    try {
      const results = await Promise.all(
        MONITORED_PINCODES.map(async (pincode) => {
          const { data, error } = await supabase.rpc('get_area_summary', {
            p_pincode: pincode,
          })
          if (error || !data) {
            throw error || new Error('Missing summary data')
          }
          return { pincode, ...data }
        }),
      )
      setSummaries(results)
      setStatus('ready')
    } catch {
      setStatus('error')
    } finally {
      setRefreshing(false)
    }
  }, [])

  useEffect(() => {
    if (authLoading || !user || !isSupabaseConfigured || !supabase) {
      return undefined
    }

    let active = true

    Promise.all(
      MONITORED_PINCODES.map(async (pincode) => {
        const { data, error } = await supabase.rpc('get_area_summary', {
          p_pincode: pincode,
        })
        if (error || !data) {
          throw error || new Error('Missing summary data')
        }
        return { pincode, ...data }
      }),
    )
      .then((results) => {
        if (!active) return
        setSummaries(results)
        setStatus('ready')
      })
      .catch(() => {
        if (!active) return
        setStatus('error')
      })

    return () => {
      active = false
    }
  }, [authLoading, user])

  async function handleSignOut() {
    if (!supabase || signingOut) return
    setSigningOut(true)
    try {
      await supabase.auth.signOut()
      navigate('/login', { replace: true })
    } finally {
      setSigningOut(false)
    }
  }

  if (authLoading) {
    return (
      <div className="page portal-page">
        <div className="card state-card" role="status" aria-live="polite">
          <div className="spinner" aria-hidden="true" />
          <p className="state-body">{STRINGS.portal.loadingText}</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return <Navigate to="/login" replace />
  }

  return (
    <div className="page portal-page">
      <div className="portal-top-row">
        <div>
          <p className="eyebrow">{STRINGS.portal.eyebrow}</p>
          <h1 className="page-title">{STRINGS.portal.title}</h1>
          <p className="page-subtitle">{STRINGS.portal.subtitle}</p>
        </div>

        <button
          type="button"
          className="btn btn-secondary"
          onClick={handleSignOut}
          disabled={signingOut}
        >
          {STRINGS.portal.signOutButton}
        </button>
      </div>

      <div className="portal-user-bar">
        <span className="portal-user-dot" aria-hidden="true" />
        <span className="portal-user-text">
          {STRINGS.portal.signedInLabel} <strong>{user.email}</strong>
        </span>
      </div>

      <section className="card portal-section" aria-labelledby="tracked-heading">
        <div className="section-header-row">
          <div>
            <h2 id="tracked-heading" className="section-title">
              {STRINGS.portal.trackedTitle}
            </h2>
            <p className="section-subtitle">{STRINGS.portal.trackedSubtitle}</p>
          </div>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => loadSummaries(true)}
            disabled={refreshing || status === 'loading'}
          >
            {refreshing
              ? STRINGS.portal.refreshingButton
              : STRINGS.portal.refreshButton}
          </button>
        </div>

        {status === 'loading' && (
          <div className="skeleton-grid" aria-live="polite">
            <div className="skeleton skeleton-lg" />
            <div className="skeleton skeleton-lg" />
          </div>
        )}

        {status === 'error' && (
          <div className="banner banner-error" role="alert">
            <div className="banner-content">
              <strong className="banner-title">{STRINGS.portal.errorText}</strong>
            </div>
          </div>
        )}

        {status === 'ready' && (
          <div className="portal-grid">
            {summaries.map((item) => (
              <Link
                key={item.pincode}
                to={`/area/${item.pincode}`}
                className="portal-area-card"
              >
                <div className="portal-area-top">
                  <span className="portal-area-pin">{item.pincode}</span>
                  {item.has_demo && (
                    <span className="portal-demo-chip">
                      {STRINGS.portal.demoTag}
                    </span>
                  )}
                </div>

                <AlertBadge level={item.level} size="sm" />

                <div className="portal-area-stats">
                  <span>
                    <strong>{Number(item.count_24h) || 0}</strong>{' '}
                    {STRINGS.portal.last24hLabel}
                  </span>
                  <span>
                    <strong>{Number(item.count_7d) || 0}</strong>{' '}
                    {STRINGS.portal.last7dLabel}
                  </span>
                </div>

                <span className="portal-area-link">
                  {STRINGS.portal.viewDetails} →
                </span>
              </Link>
            ))}
          </div>
        )}

        <p className="field-hint">{STRINGS.portal.disclaimer}</p>
      </section>

      <section className="card portal-section" aria-labelledby="quick-actions-heading">
        <h2 id="quick-actions-heading" className="section-title">
          {STRINGS.portal.quickActionsTitle}
        </h2>
        <div className="cta-actions">
          <Link to="/report" className="btn btn-primary">
            {STRINGS.home.reportButton}
          </Link>
          <Link to="/tips" className="btn btn-secondary">
            {STRINGS.tips.title}
          </Link>
          <Link to="/about" className="btn btn-secondary">
            {STRINGS.app.nav.about}
          </Link>
        </div>
      </section>
    </div>
  )
}
