const SESSION = 'webi.session'
const USERS = 'webi.users'

export function loadSession() {
  try {
    const raw = localStorage.getItem(SESSION)
    if (!raw) return null
    const data = JSON.parse(raw)
    if (!data || typeof data.sub !== 'string') return null
    return {
      sub: data.sub,
      name: typeof data.name === 'string' ? data.name : 'Пользователь Webi',
      email: typeof data.email === 'string' ? data.email : '',
      picture: typeof data.picture === 'string' ? data.picture : '',
    }
  } catch {
    return null
  }
}

export function saveSession(user) {
  localStorage.setItem(SESSION, JSON.stringify(user))
}

export function clearSession() {
  localStorage.removeItem(SESSION)
}

export function isNewUser(sub) {
  try {
    const known = JSON.parse(localStorage.getItem(USERS) || '[]')
    return !Array.isArray(known) || !known.includes(sub)
  } catch {
    return true
  }
}

export function rememberUser(sub) {
  let known = []
  try {
    const parsed = JSON.parse(localStorage.getItem(USERS) || '[]')
    if (Array.isArray(parsed)) known = parsed.filter((item) => typeof item === 'string')
  } catch {
    known = []
  }
  if (!known.includes(sub)) localStorage.setItem(USERS, JSON.stringify([...known, sub]))
}
