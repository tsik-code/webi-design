import { useAuth } from '../model/context.js'

export function AccountButton() {
  const { user, notice, error, pending, signIn, signOut, dismiss } = useAuth()

  return (
    <div className="account">
      {user ? (
        <>
          {user.picture ? (
            <img className="account__photo" src={user.picture} alt="" />
          ) : (
            <span className="account__photo account__photo--letter">{user.name.slice(0, 1)}</span>
          )}
          <span className="account__name">{user.name}</span>
          <button type="button" className="text-button" onClick={signOut}>
            Выйти
          </button>
        </>
      ) : (
        <button type="button" className="signin" onClick={signIn} disabled={pending}>
          <UserIcon />
          {pending ? 'Вход…' : 'Войти через YouTube'}
        </button>
      )}
      {error || notice ? (
        <p className={error ? 'account__pop account__pop--error' : 'account__pop'}>
          {error || notice}
          <button type="button" className="text-button" onClick={dismiss}>
            Закрыть
          </button>
        </p>
      ) : null}
    </div>
  )
}

function UserIcon() {
  return (
    <svg viewBox="0 0 24 24" className="signin__icon" aria-hidden="true">
      <circle cx="12" cy="8" r="3.2" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M5.5 19.2c1.4-2.6 3.6-3.8 6.5-3.8s5.1 1.2 6.5 3.8" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  )
}
