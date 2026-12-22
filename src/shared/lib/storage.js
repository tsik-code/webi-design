const KEY = 'webi.archive.v2'

function asVideos(value) {
  if (!Array.isArray(value)) return []
  return value.filter((item) => item && typeof item.id === 'string' && typeof item.title === 'string')
}

export function loadArchive() {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return null
    const data = JSON.parse(raw)
    if (!data || typeof data !== 'object') return null
    return {
      history: asVideos(data.history),
      liked: asVideos(data.liked),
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
