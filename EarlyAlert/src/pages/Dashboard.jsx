import { useCallback, useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import AlertBadge from '../components/AlertBadge.jsx'
import AlertMap from '../components/AlertMap.jsx'
import PincodeSearch from '../components/PincodeSearch.jsx'
import SymptomBars from '../components/SymptomBars.jsx'
import TipsList from '../components/TipsList.jsx'
import { AREAS } from '../data/areas.js'
import { isValidPincode } from '../data/symptoms.js'
import { STRINGS } from '../data/strings.js'
import { getTipsForTopSymptoms } from '../data/tips.js'
import { isSupabaseConfigured, supabase } from '../lib/supabase.js'

function formatReportLabel(count) {
  return count === 1
    ? STRINGS.dashboard.countUnitSingular
    : STRINGS.dashboard.countUnit
}

export default function Dashboard() {
  const { pincode = '' } = useParams()
  const cleanPincode = pincode.trim()
  const validPincode = isValidPincode(cleanPincode)

  const [state, setState] = useState({
    status: validPincode ? 'loading' : 'invalid',
    data: null,
  })
  const [shareFeedback, setShareFeedback] = useState('')

  const fetchSummary = useCallback(async () => {
    if (!validPincode) {
      setState({ status: 'invalid', data: null })
      return
    }
    if (!isSupabaseConfigured || !supabase) {
      setState({ status: 'config', data: null })
      return
    }

    setState({ status: 'loading', data: null })

    try {
      const { data, error } = await supabase.rpc('get_area_summary', {
        p_pincode: cleanPincode,
      })

      if (error || !data) {
        setState({ status: 'error', data: null })
        return
      }

      setState({ status: 'ready', data })
    } catch {
      setState({ status: 'error', data: null })
    }
  }, [cleanPincode, validPincode])

  useEffect(() => {
    let active = true
    async function run() {
      if (!validPincode) {
        if (active) setState({ status: 'invalid', data: null })
        return
      }
      if (!isSupabaseConfigured || !supabase) {
        if (active) setState({ status: 'config', data: null })
        return
      }
      if (active) setState({ status: 'loading', data: null })
      try {
        const { data, error } = await supabase.rpc('get_area_summary', {
          p_pincode: cleanPincode,
        })
        if (!active) return
        if (error || !data) {
          setState({ status: 'error', data: null })
          return
        }
        setState({ status: 'ready', data })
      } catch {
        if (active) setState({ status: 'error', data: null })
      }
    }
    run()
    return () => {
      active = false
    }
  }, [cleanPincode, validPincode])

  const sortedSymptoms = useMemo(() => {
    const raw = state.data?.symptoms
    if (!raw || typeof raw !== 'object') return []
    return Object.entries(raw)
      .map(([key, value]) => [key, Number(value) || 0])
      .filter(([, value]) => value > 0)
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
  }, [state.data])

  const topTips = useMemo(
    () => getTipsForTopSymptoms(sortedSymptoms, 3),
    [sortedSymptoms],
  )

  async function handleShare() {
    const url = window.location.href
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(url)
      } else {
        const area = document.createElement('textarea')
        area.value = url
        area.style.position = 'fixed'
        area.style.opacity = '0'
        document.body.appendChild(area)
        area.select()
        document.execCommand('copy')
        document.body.removeChild(area)
      }
      setShareFeedback(STRINGS.dashboard.shareCopied)
    } catch {
      setShareFeedback(STRINGS.dashboard.shareFailed)
    }
    window.setTimeout(() => setShareFeedback(''), 2800)
  }

  if (state.status === 'invalid') {
    return (
      <div className="page dashboard-page">
        <section className="card state-card" role="alert">
          <h1 className="state-title">{STRINGS.dashboard.invalidTitle}</h1>
          <p className="state-body">{STRINGS.dashboard.invalidBody}</p>
          <PincodeSearch />
        </section>
      </div>
    )
  }

  if (state.status === 'config') {
    return (
      <div className="page dashboard-page">
        <section className="card state-card" role="alert">
          <p className="eyebrow">
            {STRINGS.dashboard.eyebrow} · {cleanPincode}
          </p>
          <h1 className="state-title">{STRINGS.dashboard.notConfiguredTitle}</h1>
          <p className="state-body">{STRINGS.dashboard.notConfiguredBody}</p>
          <div className="state-actions">
            <Link to="/" className="btn btn-secondary">
              {STRINGS.dashboard.backHome}
            </Link>
          </div>
        </section>
      </div>
    )
  }

  if (state.status === 'loading') {
    return (
      <div className="page dashboard-page">
        <div className="card state-card" role="status" aria-live="polite">
          <div className="spinner" aria-hidden="true" />
          <h1 className="state-title">{STRINGS.dashboard.loadingTitle}</h1>
          <p className="state-body">{STRINGS.dashboard.loadingBody}</p>
          <div className="skeleton-grid" aria-hidden="true">
            <div className="skeleton skeleton-lg" />
            <div className="skeleton skeleton-md" />
            <div className="skeleton skeleton-sm" />
          </div>
        </div>
      </div>
    )
  }

  if (state.status === 'error') {
    return (
      <div className="page dashboard-page">
        <section className="card state-card" role="alert">
          <p className="eyebrow">
            {STRINGS.dashboard.eyebrow} · {cleanPincode}
          </p>
          <h1 className="state-title">{STRINGS.dashboard.errorTitle}</h1>
          <p className="state-body">{STRINGS.dashboard.errorBody}</p>
          <div className="state-actions">
            <button
              type="button"
              className="btn btn-primary"
              onClick={fetchSummary}
            >
              {STRINGS.dashboard.retryButton}
            </button>
            <Link to="/" className="btn btn-secondary">
              {STRINGS.dashboard.backHome}
            </Link>
          </div>
        </section>
      </div>
    )
  }

  const summary = state.data
  const levelKey = STRINGS.dashboard.levels[summary.level]
    ? summary.level
    : 'no_data'
  const levelMeta = STRINGS.dashboard.levels[levelKey]
  const count24h = Number(summary.count_24h) || 0
  const count7d = Number(summary.count_7d) || 0
  const hasDemo = Boolean(summary.has_demo)
  const canShowBreakdown = count24h >= 5 && sortedSymptoms.length > 0
  const hasMapCoords = Boolean(AREAS[cleanPincode])

  return (
    <div className="page dashboard-page">
      <div className="dashboard-top-row">
        <div>
          <p className="eyebrow">{STRINGS.dashboard.eyebrow}</p>
          <h1 className="page-title pincode-heading">{cleanPincode}</h1>
        </div>
        <div className="dashboard-actions">
          <button
            type="button"
            className="btn btn-secondary share-btn"
            onClick={handleShare}
          >
            <svg viewBox="0 0 20 20" width="16" height="16" fill="none" aria-hidden="true">
              <circle cx="15" cy="4.5" r="2.2" stroke="currentColor" strokeWidth="1.7" />
              <circle cx="5" cy="10" r="2.2" stroke="currentColor" strokeWidth="1.7" />
              <circle cx="15" cy="15.5" r="2.2" stroke="currentColor" strokeWidth="1.7" />
              <path
                d="M7 8.9L13 5.6M7 11.1L13 14.4"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
              />
            </svg>
            <span>{STRINGS.dashboard.shareButton}</span>
          </button>
        </div>
      </div>

      {shareFeedback && (
        <p className="toast-inline" role="status" aria-live="polite">
          {shareFeedback}
        </p>
      )}

      {hasDemo && (
        <div className="banner banner-demo" role="note">
          <div className="banner-content">
            <strong className="banner-title">
              {STRINGS.dashboard.demoBannerTitle}
            </strong>
            <p className="banner-body">{STRINGS.dashboard.demoBannerBody}</p>
          </div>
        </div>
      )}

      <section className={`card summary-card summary-card-${levelKey}`}>
        <div className="summary-header">
          <AlertBadge level={levelKey} size="lg" />
          <p className="summary-message">{levelMeta.message}</p>
        </div>

        <div className="stats-grid">
          <div className="stat-box">
            <span className="stat-label">{STRINGS.dashboard.count24hLabel}</span>
            <span className="stat-value">{count24h}</span>
            <span className="stat-unit">{formatReportLabel(count24h)}</span>
          </div>
          <div className="stat-box">
            <span className="stat-label">{STRINGS.dashboard.count7dLabel}</span>
            <span className="stat-value">{count7d}</span>
            <span className="stat-unit">{formatReportLabel(count7d)}</span>
          </div>
        </div>

        <p className="disclaimer-text">{STRINGS.dashboard.disclaimer}</p>
      </section>

      <section className="card chart-card" aria-labelledby="symptoms-chart-heading">
        <h2 id="symptoms-chart-heading" className="section-title">
          {STRINGS.dashboard.chartTitle}
        </h2>

        {canShowBreakdown ? (
          <>
            <p className="section-subtitle">{STRINGS.dashboard.chartSubtitle}</p>
            <SymptomBars entries={sortedSymptoms} />
          </>
        ) : (
          <div className="empty-breakdown">
            <h3 className="empty-title">{STRINGS.dashboard.noBreakdownTitle}</h3>
            <p className="empty-body">{STRINGS.dashboard.noBreakdownBody}</p>
          </div>
        )}
      </section>

      {hasMapCoords && (
        <section className="card map-card" aria-labelledby="area-map-heading">
          <h2 id="area-map-heading" className="section-title">
            {STRINGS.dashboard.mapTitle}
          </h2>
          <p className="section-subtitle">{STRINGS.dashboard.mapSubtitle}</p>
          <AlertMap
            areaCounts={{ [cleanPincode]: count24h }}
            levelByPincode={{ [cleanPincode]: levelKey }}
            focusPincode={cleanPincode}
          />
        </section>
      )}

      {canShowBreakdown && topTips.length > 0 && (
        <section className="tips-section" aria-labelledby="top-tips-heading">
          <div className="section-header-row">
            <div>
              <h2 id="top-tips-heading" className="section-title">
                {STRINGS.dashboard.tipsTitle}
              </h2>
              <p className="section-subtitle">
                {STRINGS.dashboard.tipsSubtitle}
              </p>
            </div>
            <Link to="/tips" className="inline-link">
              {STRINGS.dashboard.allTipsLink}
            </Link>
          </div>
          <TipsList tips={topTips} />
        </section>
      )}

      <section className="card footer-cta-card">
        <div className="cta-actions">
          <Link
            to={`/report?pincode=${cleanPincode}`}
            className="btn btn-primary btn-lg"
          >
            {STRINGS.dashboard.reportHere}
          </Link>
          <Link to="/tips" className="btn btn-secondary">
            {STRINGS.dashboard.allTipsLink}
          </Link>
        </div>
        <div className="divider" />
        <PincodeSearch compact />
      </section>
    </div>
  )
}
