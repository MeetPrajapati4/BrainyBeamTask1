const key = 'umamigo.customer'

export function readToken() {
  const expiry = Number(sessionStorage.getItem(key + '.expiry'))
  return expiry > Date.now() ? sessionStorage.getItem(key) : null
}

export function saveSession(token) {
  sessionStorage.setItem(key, token)
  sessionStorage.setItem(key + '.expiry', String(Date.now() + 15 * 60000))
}

export function clearSession() {
  sessionStorage.removeItem(key)
  sessionStorage.removeItem(key + '.expiry')
}

export function remainingTime() {
  return Math.max(0, Number(sessionStorage.getItem(key + '.expiry')) - Date.now())
}
