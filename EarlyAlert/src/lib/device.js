const DEVICE_TOKEN_KEY = 'earlyalert_device_token'

function generateToken() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID()
  }
  // Fallback RFC 4122 v4 UUID for older mobile browsers without randomUUID
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (ch) => {
    const rand = (Math.random() * 16) | 0
    const value = ch === 'x' ? rand : (rand & 0x3) | 0x8
    return value.toString(16)
  })
}

export function getDeviceToken() {
  try {
    const existing = window.localStorage.getItem(DEVICE_TOKEN_KEY)
    if (existing) return existing
    const next = generateToken()
    window.localStorage.setItem(DEVICE_TOKEN_KEY, next)
    return next
  } catch {
    return generateToken()
  }
}
