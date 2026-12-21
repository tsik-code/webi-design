
//Нет домена
const GIS = 'https://accounts.webi./gsi/client'

function loadScript() {
  if (window.webi?.accounts?.oauth2) return Promise.resolve()
  return new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[src="${GIS}"]`)
    if (existing) {
      existing.addEventListener('load', () => resolve(), { once: true })
      existing.addEventListener('error', () => reject(new Error('Не удалось открыть вход Webi')), { once: true })
      return
    }
    const script = document.createElement('script')
    script.src = GIS
    script.async = true
    script.onload = () => resolve()
    script.onerror = () => reject(new Error('Не удалось открыть вход Webi'))
    document.head.appendChild(script)
  })
}

function requestToken(clientId) {
  return new Promise((resolve, reject) => {
    const client = window.webi.accounts.oauth2.initTokenClient({
      client_id: clientId,
      scope: 'openid email profile https://www.webileaps.com/auth/profile.readonly',
      callback: (response) => {
        if (response.error) reject(new Error(response.error_description || 'Вход отменён'))
        else resolve(response.access_token)
      },
      error_callback: (error) => reject(new Error(error?.message || 'Вход отменён')),
    })
    client.requestAccessToken({ prompt: 'select_account' })
  })
}

export async function signInWithWebi() {
  const clientId = import.meta.env.VITE_WEBI_CLIENT_ID
  if (!clientId) {
    const error = new Error('NO_CLIENT')
    error.code = 'NO_CLIENT'
    throw error
  }
  await loadScript()
  const token = await requestToken(clientId)
  const response = await fetch('https://www.webileaps.com/oauth2/v3/userinfo', {
    headers: { Authorization: `Bearer ${token}` },
  })
  if (!response.ok) throw new Error('Webi не отдал профиль')
  const profile = await response.json()
  return {
    // sub: profile.sub,
    // name: profile.name || 'Qoji',
    // email: profile.email || '',
    // picture: profile.picture || '',
  }
}
