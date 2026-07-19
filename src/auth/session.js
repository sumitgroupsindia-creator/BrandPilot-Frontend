const STORAGE_KEY = 'brandpilot-user'
const BUSINESS_KEY = 'brandpilot-active-business'
const AUTH_SESSION_EXPIRED_EVENT = 'brandpilot-auth-session-expired'

const OLD_SESSION_KEYS = [
  'brandpilot-token',
  'brandpilot-access-token',
  'brandpilot-auth-token',
  'accessToken',
  'token',
  'apiToken',
  'api_token',
  'user',
]

function readJson(key) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function extractAuthSource(payload) {
  if (!payload || typeof payload !== 'object') return null
  return payload.data || payload.user || payload
}

export function extractAccessToken(user) {
  return user?.accessToken || user?.token || user?.apiToken || user?.api_token || ''
}

export function isValidJwt(token) {
  if (!token || typeof token !== 'string') return false
  const parts = token.split('.')
  if (parts.length !== 3) return false

  try {
    const payload = JSON.parse(atob(parts[1].replace(/-/g, '+').replace(/_/g, '/')))
    return Boolean(payload?.sub)
  } catch {
    return false
  }
}

export function normalizeAuthUser(payload, previous = null, options = {}) {
  const source = extractAuthSource(payload)
  if (!source || typeof source !== 'object') return source

  const preservePrevious = options.preservePrevious !== false
  const base = preservePrevious && previous ? previous : null
  const accessToken = extractAccessToken(source) || (preservePrevious ? extractAccessToken(base) : '')
  const tenantId = source.tenantId || source.tenant_id || (preservePrevious ? base?.tenantId || base?.tenant_id : 0) || 0

  return {
    ...(base || {}),
    ...source,
    id: source.id || source.userId || source.user_id || base?.id || base?.userId,
    userId: source.userId || source.user_id || source.id || base?.userId || base?.id,
    name: source.name || source.userName || base?.name || base?.userName || '',
    email: source.email || source.emailId || base?.email || base?.emailId || '',
    tenantId,
    accessToken,
  }
}

export function readStoredUser() {
  const user = normalizeAuthUser(readJson(STORAGE_KEY), null, { preservePrevious: false })
  if (user && !isValidJwt(extractAccessToken(user))) {
    clearAuthStorage()
    return null
  }
  return user
}

export function readStoredBusiness() {
  return readJson(BUSINESS_KEY)
}

export function writeStoredUser(user) {
  if (user) localStorage.setItem(STORAGE_KEY, JSON.stringify(user))
  else localStorage.removeItem(STORAGE_KEY)
}

export function writeStoredBusiness(business) {
  if (business) localStorage.setItem(BUSINESS_KEY, JSON.stringify(business))
  else localStorage.removeItem(BUSINESS_KEY)
}

export function clearAuthStorage(options = {}) {
  localStorage.removeItem(STORAGE_KEY)
  localStorage.removeItem(BUSINESS_KEY)
  OLD_SESSION_KEYS.forEach((key) => localStorage.removeItem(key))

  if (options.includeSessionStorage !== false) {
    sessionStorage.removeItem(STORAGE_KEY)
    sessionStorage.removeItem(BUSINESS_KEY)
    OLD_SESSION_KEYS.forEach((key) => sessionStorage.removeItem(key))
  }
}

export function expireAuthSession() {
  clearAuthStorage()
  window.dispatchEvent(new CustomEvent(AUTH_SESSION_EXPIRED_EVENT))
}

export function normalizeLoginSession(payload) {
  const nextUser = normalizeAuthUser(payload, null, { preservePrevious: false })
  if (!nextUser?.id && !nextUser?.userId && !nextUser?.email) {
    throw new Error('Login response did not include user details.')
  }
  if (!isValidJwt(extractAccessToken(nextUser))) {
    throw new Error('Login response did not include an auth token. Please contact support.')
  }
  return nextUser
}

export { STORAGE_KEY, BUSINESS_KEY, AUTH_SESSION_EXPIRED_EVENT }
