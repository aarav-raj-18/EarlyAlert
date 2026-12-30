import { useId, useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { STRINGS } from '../data/strings.js'
import { useAuthSession } from '../lib/auth.js'
import { isSupabaseConfigured, supabase } from '../lib/supabase.js'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function Login() {
  const navigate = useNavigate()
  const { user, loading: authLoading } = useAuthSession()

  const emailId = useId()
  const emailErrorId = useId()
  const passwordId = useId()
  const passwordErrorId = useId()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [fieldErrors, setFieldErrors] = useState({})
  const [formError, setFormError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  if (!authLoading && user) {
    return <Navigate to="/portal" replace />
  }

  async function handleSubmit(event) {
    event.preventDefault()
    if (submitting) return

    const cleanEmail = email.trim()
    const nextErrors = {}

    if (!EMAIL_RE.test(cleanEmail)) {
      nextErrors.email = STRINGS.login.emailError
    }
    if (!password) {
      nextErrors.password = STRINGS.login.passwordError
    }

    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors)
      return
    }

    setFieldErrors({})
    setFormError('')

    if (!isSupabaseConfigured || !supabase) {
      setFormError(STRINGS.login.notConfigured)
      return
    }

    setSubmitting(true)

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: cleanEmail,
        password,
      })

      if (error) {
        const msg = (error.message || '').toLowerCase()
        if (msg.includes('email not confirmed')) {
          setFormError(STRINGS.login.emailNotConfirmed)
        } else if (
          msg.includes('invalid login credentials') ||
          msg.includes('invalid credentials')
        ) {
          setFormError(STRINGS.login.invalidCredentials)
        } else {
          setFormError(STRINGS.login.genericError)
        }
        return
      }

      navigate('/portal', { replace: true })
    } catch {
      setFormError(STRINGS.login.genericError)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="page login-page">
      <div className="page-header">
        <p className="eyebrow">{STRINGS.login.eyebrow}</p>
        <h1 className="page-title">{STRINGS.login.title}</h1>
        <p className="page-subtitle">{STRINGS.login.subtitle}</p>
      </div>

      <section className="card login-card" aria-label={STRINGS.login.title}>
        {formError && (
          <div className="banner banner-error" role="alert">
            <div className="banner-content">
              <strong className="banner-title">{formError}</strong>
            </div>
          </div>
        )}

        <form className="login-form" onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor={emailId} className="field-label">
              {STRINGS.login.emailLabel}
            </label>
            <input
              id={emailId}
              name="email"
              type="email"
              autoComplete="email"
              inputMode="email"
              placeholder={STRINGS.login.emailPlaceholder}
              value={email}
              onChange={(event) => {
                setEmail(event.target.value)
                if (fieldErrors.email) {
                  setFieldErrors((prev) => ({ ...prev, email: '' }))
                }
                if (formError) setFormError('')
              }}
              disabled={submitting}
              aria-invalid={fieldErrors.email ? 'true' : 'false'}
              aria-describedby={fieldErrors.email ? emailErrorId : undefined}
              className={`text-input login-input${
                fieldErrors.email ? ' input-error' : ''
              }`}
            />
            {fieldErrors.email && (
              <p id={emailErrorId} className="field-error" role="alert">
                {fieldErrors.email}
              </p>
            )}
          </div>

          <div className="form-group">
            <label htmlFor={passwordId} className="field-label">
              {STRINGS.login.passwordLabel}
            </label>
            <div className="password-field">
              <input
                id={passwordId}
                name="password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                placeholder={STRINGS.login.passwordPlaceholder}
                value={password}
                onChange={(event) => {
                  setPassword(event.target.value)
                  if (fieldErrors.password) {
                    setFieldErrors((prev) => ({ ...prev, password: '' }))
                  }
                  if (formError) setFormError('')
                }}
                disabled={submitting}
                aria-invalid={fieldErrors.password ? 'true' : 'false'}
                aria-describedby={
                  fieldErrors.password ? passwordErrorId : undefined
                }
                className={`text-input login-input password-input${
                  fieldErrors.password ? ' input-error' : ''
                }`}
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword((prev) => !prev)}
                disabled={submitting}
                aria-label={
                  showPassword
                    ? STRINGS.login.hidePassword
                    : STRINGS.login.showPassword
                }
              >
                {showPassword
                  ? STRINGS.login.hidePassword
                  : STRINGS.login.showPassword}
              </button>
            </div>
            {fieldErrors.password && (
              <p id={passwordErrorId} className="field-error" role="alert">
                {fieldErrors.password}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="btn btn-primary btn-lg btn-block"
            disabled={submitting}
          >
            {submitting
              ? STRINGS.login.submittingButton
              : STRINGS.login.submitButton}
          </button>

          <p className="login-security-note">{STRINGS.login.securityNote}</p>
        </form>
      </section>

      <div className="card login-anon-card" role="note">
        <div>
          <strong className="login-anon-title">
            {STRINGS.login.anonymousNoteTitle}
          </strong>
          <p className="login-anon-body">{STRINGS.login.anonymousNoteBody}</p>
        </div>
        <Link to="/report" className="btn btn-secondary">
          {STRINGS.login.anonymousReportLink}
        </Link>
      </div>
    </div>
  )
}
