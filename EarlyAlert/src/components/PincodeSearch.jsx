import { useId, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { isValidPincode } from '../data/symptoms.js'
import { STRINGS } from '../data/strings.js'

export default function PincodeSearch({ initialValue = '', compact = false }) {
  const inputId = useId()
  const errorId = useId()
  const navigate = useNavigate()
  const [pincode, setPincode] = useState(initialValue)
  const [error, setError] = useState('')

  function handleChange(event) {
    const digitsOnly = event.target.value.replace(/\D/g, '').slice(0, 6)
    setPincode(digitsOnly)
    if (error) setError('')
  }

  function handleSubmit(event) {
    event.preventDefault()
    const cleaned = pincode.trim()
    if (!isValidPincode(cleaned)) {
      setError(STRINGS.pincodeSearch.invalidError)
      return
    }
    navigate(`/area/${cleaned}`)
  }

  return (
    <form
      className={`pincode-search${compact ? ' pincode-search-compact' : ''}`}
      onSubmit={handleSubmit}
      noValidate
    >
      <label className="field-label" htmlFor={inputId}>
        {STRINGS.pincodeSearch.label}
      </label>
      <div className="pincode-search-row">
        <input
          id={inputId}
          name="pincode"
          type="text"
          inputMode="numeric"
          autoComplete="postal-code"
          maxLength={6}
          placeholder={STRINGS.pincodeSearch.placeholder}
          value={pincode}
          onChange={handleChange}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={error ? errorId : undefined}
          className={`text-input pincode-input${error ? ' input-error' : ''}`}
        />
        <button type="submit" className="btn btn-secondary pincode-submit">
          {STRINGS.pincodeSearch.button}
        </button>
      </div>
      {error && (
        <p id={errorId} className="field-error" role="alert">
          {error}
        </p>
      )}
    </form>
  )
}
