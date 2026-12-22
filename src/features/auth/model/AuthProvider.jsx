import { useCallback, useMemo, useState } from 'react'

// import { signInWithWebi } from './webi.js'
import { AuthContext } from './context.js'
import { clearSession, isNewUser, loadSession, rememberUser, saveSession } from './session.js'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => loadSession())
  const [notice, setNotice] = useState('')
  const [error, setError] = useState('')
  const [pending, setPending] = useState(false)

  const signIn = useCallback(async () => {
    setError('')
    setNotice('')
    setPending(true)
    try {
      const profile = await signInWithWebi()
      const fresh = isNewUser(profile.sub)
      rememberUser(profile.sub)
      saveSession(profile)
      setUser(profile)
      setNotice(fresh ? 'Аккаунт зарегистрирован через Webi' : `Вы вошли как ${profile.name}`)
    } catch (err) {
      if (err.code === 'NO_CLIENT') {
        setError('Для входа укажите VITE_WEBI_CLIENT_ID в файле .env и перезапустите сервер.')
      } else {
        setError(err.message || 'Не удалось войти через Webi')
      }
    } finally {
      setPending(false)
    }
  }, [])

  const signOut = useCallback(() => {
    clearSession()
    setUser(null)
    setNotice('')
    setError('')
  }, [])  

  const dismiss = useCallback(() => {
    setNotice('')
    setError('')
  }, [])

  const api = useMemo(
    () => ({ user, notice, error, pending, signIn, signOut, dismiss }),
    [user, notice, error, pending, signIn, signOut, dismiss],
  )

  return <AuthContext.Provider value={api}>{children}</AuthContext.Provider>
}
