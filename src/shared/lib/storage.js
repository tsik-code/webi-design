const KEY = 'webi.archive.v2'

function asContact(value) {
  if (!Array.isArray(value)) return []
  return value.filter((item) => item && typeof item.id === 'string' && typeof item.title === 'string')
}


// Дополнить пути с config/navigation.js
export function loadArchive() {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return null
    const data = JSON.parse(raw)
    if (!data || typeof data !== 'object') return null
    return {
      date: asContact(data.date),
      match: asContact(data.match),

    }
  } catch {
    return null
  }
}

export function saveArchive(state) {
  try {
    localStorage.setItem(KEY, JSON.stringify(state))
  } catch {
    // Приватный режим или переполненное хранилище.
  }
}
