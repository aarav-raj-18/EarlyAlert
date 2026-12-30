import { useId, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import Chip from '../components/Chip.jsx'
import {
  AGE_GROUPS,
  ONSET_OPTIONS,
  SYMPTOMS,
  isValidPincode,
} from '../data/symptoms.js'
import { STRINGS } from '../data/strings.js'
import { getDeviceToken } from '../lib/device.js'
import { isSupabaseConfigured, supabase } from '../lib/supabase.js'

const MAX_LOCALITY_LEN = 60

export default function Report() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const rawInitialPin = searchParams.get('pincode') || ''
  const initialPin = rawInitialPin.replace(/\D/g, '').slice(0, 6)

  const pincodeId = useId()
  const pincodeErrorId = useId()
  const localityId = useId()
  const symptomsErrorId = useId()

  const [pincode, setPincode] = useState(initialPin)
  const [locality, setLocality] = useState('')
  const [ageGroup, setAgeGroup] = useState('')
  const [selectedSymptoms, setSelectedSymptoms] = useState([])
  const [onset, setOnset] = useState('')

  const [fieldErrors, setFieldErrors] = useState({})
  const [submitStatus, setSubmitStatus] = useState(null) // null | { type: 'already_reported' | 'error' | 'config', message: string }
  const [submitting, setSubmitting] = useState(false)

  const hasBreathingSelected = selectedSymptoms.includes('breathing')

  function toggleSymptom(key) {
    setSelectedSymptoms((prev) =>
      prev.includes(key) ? prev.filter((item) => item !== key) : [...prev, key],
    )
    if (fieldErrors.symptoms) {
      setFieldErrors((prev) => ({ ...prev, symptoms: '' }))
    }
    if (submitStatus?.type === 'error') {
      setSubmitStatus(null)
    }
  }

  function handlePincodeChange(event) {
    const digitsOnly = event.target.value.replace(/\D/g, '').slice(0, 6)
    setPincode(digitsOnly)
    if (fieldErrors.pincode) {
      setFieldErrors((prev) => ({ ...prev, pincode: '' }))
    }
  }

  function handleLocalityChange(event) {
    setLocality(event.target.value.slice(0, MAX_LOCALITY_LEN))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    if (submitting) return

    const cleanedPin = pincode.trim()
    const nextErrors = {}

    if (!isValidPincode(cleanedPin)) {
      nextErrors.pincode = STRINGS.report.fields.pincodeError
    }
    if (selectedSymptoms.length === 0) {
      nextErrors.symptoms = STRINGS.report.fields.symptomsError
    }

    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors)
      return
    }

    setFieldErrors({})
    setSubmitStatus(null)

    if (!isSupabaseConfigured || !supabase) {
      setSubmitStatus({
        type: 'config',
        message: STRINGS.report.notConfigured,
      })
      return
    }

    setSubmitting(true)

    try {
      const cleanedLocality = locality.trim()
      const { data, error } = await supabase.rpc('submit_report', {
        p_pincode: cleanedPin,
        p_symptoms: selectedSymptoms,
        p_device_token: getDeviceToken(),
        p_locality: cleanedLocality ? cleanedLocality : null,
        p_age_group: ageGroup || null,
        p_onset: onset || null,
      })

      if (error) {
        setSubmitStatus({
          type: 'error',
          message: STRINGS.report.submitError,
        })
        return
      }

      if (data === 'ok') {
        navigate(`/area/${cleanedPin}`, { replace: false })
        return
      }

      if (data === 'already_reported') {
        setSubmitStatus({
          type: 'already_reported',
          message: STRINGS.report.alreadyReported,
        })
        return
      }

      setSubmitStatus({
        type: 'error',
        message: STRINGS.report.submitError,
      })
    } catch {
      setSubmitStatus({
        type: 'error',
        message: STRINGS.report.submitError,
      })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="page report-page">
      <div className="page-header">
        <h1 className="page-title">{STRINGS.report.title}</h1>
        <p className="page-subtitle">{STRINGS.report.subtitle}</p>
        <p className="privacy-inline">{STRINGS.report.privacyNote}</p>
      </div>

      {hasBreathingSelected && (
        <div className="banner banner-emergency" role="alert" aria-live="assertive">
          <div className="banner-content">
            <strong className="banner-title">{STRINGS.report.emergencyTitle}</strong>
            <p className="banner-body">{STRINGS.report.emergencyBody}</p>
          </div>
          <a href="tel:112" className="btn btn-emergency">
            {STRINGS.app.emergencyShortcut}
          </a>
        </div>
      )}

      {submitStatus && (
        <div
          className={`banner ${
            submitStatus.type === 'already_reported'
              ? 'banner-warning'
              : 'banner-error'
          }`}
          role="alert"
        >
          <div className="banner-content">
            <strong className="banner-title">{submitStatus.message}</strong>
            {submitStatus.type === 'already_reported' &&
              isValidPincode(pincode.trim()) && (
                <p className="banner-body">
                  <Link to={`/area/${pincode.trim()}`} className="inline-link">
                    View community totals for {pincode.trim()}
                  </Link>
                </p>
              )}
          </div>
        </div>
      )}

      <form className="card report-form" onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <div className="label-row">
            <label htmlFor={pincodeId} className="field-label">
              {STRINGS.report.fields.pincode}
            </label>
            <span className="badge-tag badge-required">
              {STRINGS.report.fields.pincodeRequired}
            </span>
          </div>
          <input
            id={pincodeId}
            name="pincode"
            type="text"
            inputMode="numeric"
            autoComplete="postal-code"
            maxLength={6}
            placeholder={STRINGS.report.fields.pincodePlaceholder}
            value={pincode}
            onChange={handlePincodeChange}
            disabled={submitting}
            aria-invalid={fieldErrors.pincode ? 'true' : 'false'}
            aria-describedby={fieldErrors.pincode ? pincodeErrorId : undefined}
            className={`text-input pincode-input${
              fieldErrors.pincode ? ' input-error' : ''
            }`}
          />
          {fieldErrors.pincode ? (
            <p id={pincodeErrorId} className="field-error" role="alert">
              {fieldErrors.pincode}
            </p>
          ) : (
            <p className="field-hint">{STRINGS.report.fields.pincodeHint}</p>
          )}
        </div>

        <fieldset
          className="form-group fieldset-reset"
          aria-describedby={fieldErrors.symptoms ? symptomsErrorId : undefined}
        >
          <div className="label-row">
            <legend className="field-label">
              {STRINGS.report.fields.symptoms}
            </legend>
            <span className="badge-tag badge-required">
              {STRINGS.report.fields.symptomsRequired}
            </span>
          </div>

          <div className="chip-grid">
            {SYMPTOMS.map((symptom) => (
              <Chip
                key={symptom.key}
                name={`symptom-${symptom.key}`}
                label={symptom.label}
                selected={selectedSymptoms.includes(symptom.key)}
                disabled={submitting}
                variant={symptom.tipGroup === 'emergency' ? 'emergency' : 'default'}
                onClick={() => toggleSymptom(symptom.key)}
              />
            ))}
          </div>

          {fieldErrors.symptoms && (
            <p id={symptomsErrorId} className="field-error" role="alert">
              {fieldErrors.symptoms}
            </p>
          )}
        </fieldset>

        <fieldset className="form-group fieldset-reset">
          <div className="label-row">
            <legend className="field-label">{STRINGS.report.fields.onset}</legend>
            <span className="badge-tag badge-optional">
              {STRINGS.report.fields.onsetOptional}
            </span>
          </div>
          <div className="chip-grid">
            {ONSET_OPTIONS.map((option) => (
              <Chip
                key={option.value}
                name={`onset-${option.value}`}
                label={option.label}
                selected={onset === option.value}
                disabled={submitting}
                onClick={() =>
                  setOnset((prev) => (prev === option.value ? '' : option.value))
                }
              />
            ))}
          </div>
        </fieldset>

        <fieldset className="form-group fieldset-reset">
          <div className="label-row">
            <legend className="field-label">
              {STRINGS.report.fields.ageGroup}
            </legend>
            <span className="badge-tag badge-optional">
              {STRINGS.report.fields.ageGroupOptional}
            </span>
          </div>
          <div className="chip-grid">
            {AGE_GROUPS.map((group) => (
              <Chip
                key={group.value}
                name={`age-${group.value}`}
                label={group.label}
                selected={ageGroup === group.value}
                disabled={submitting}
                onClick={() =>
                  setAgeGroup((prev) => (prev === group.value ? '' : group.value))
                }
              />
            ))}
          </div>
        </fieldset>

        <div className="form-group">
          <div className="label-row">
            <label htmlFor={localityId} className="field-label">
              {STRINGS.report.fields.locality}
            </label>
            <span className="badge-tag badge-optional">
              {STRINGS.report.fields.localityOptional}
            </span>
          </div>
          <input
            id={localityId}
            name="locality"
            type="text"
            maxLength={MAX_LOCALITY_LEN}
            placeholder={STRINGS.report.fields.localityPlaceholder}
            value={locality}
            onChange={handleLocalityChange}
            disabled={submitting}
            className="text-input"
          />
          <div className="hint-row">
            <p className="field-hint">{STRINGS.report.fields.localityHint}</p>
            <span className="char-count" aria-live="polite">
              {locality.length}/{MAX_LOCALITY_LEN}
            </span>
          </div>
        </div>

        <div className="submit-section">
          <p className="consent-text">{STRINGS.report.consent}</p>
          <button
            type="submit"
            className="btn btn-primary btn-lg btn-block"
            disabled={submitting}
          >
            {submitting
              ? STRINGS.report.submittingButton
              : STRINGS.report.submitButton}
          </button>
        </div>
      </form>
    </div>
  )
}
