export const PINCODE_REGEX = /^[1-9][0-9]{5}$/

export const SYMPTOMS = [
  { key: 'fever', label: 'Fever', tipGroup: 'fever' },
  { key: 'body_pain', label: 'Body pain', tipGroup: 'fever' },
  { key: 'headache', label: 'Headache', tipGroup: 'fever' },
  { key: 'cough', label: 'Cough', tipGroup: 'respiratory' },
  { key: 'cold', label: 'Cold', tipGroup: 'respiratory' },
  { key: 'sore_throat', label: 'Sore throat', tipGroup: 'respiratory' },
  { key: 'breathing', label: 'Breathing difficulty', tipGroup: 'emergency' },
  { key: 'vomiting', label: 'Vomiting', tipGroup: 'stomach' },
  { key: 'loose_motions', label: 'Loose motions', tipGroup: 'stomach' },
  { key: 'rash', label: 'Rash', tipGroup: 'skin' },
]

export const SYMPTOM_BY_KEY = Object.fromEntries(
  SYMPTOMS.map((item) => [item.key, item]),
)

export const AGE_GROUPS = [
  { value: '0-12', label: '0-12' },
  { value: '13-18', label: '13-18' },
  { value: '19-40', label: '19-40' },
  { value: '41-60', label: '41-60' },
  { value: '60+', label: '60+' },
]

export const ONSET_OPTIONS = [
  { value: 'today', label: 'Today' },
  { value: '2-3_days', label: '2-3 days' },
  { value: '4_plus_days', label: '4+ days' },
]

export function isValidPincode(value) {
  return PINCODE_REGEX.test(String(value || '').trim())
}
