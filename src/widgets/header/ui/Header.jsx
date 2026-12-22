import { Link } from 'react-router'

import { AccountButton } from '../../../features/auth/ui/AccountButton.jsx'
import { SearchForm } from '../../../features/search/ui/SearchForm.jsx'
import { IconMenu } from '../../../shared/ui/icons.jsx'

export function Header({ onMenu, open }) {
  return (
    <header className="header">
      <div className="brand">
        <button
          type="button"
          className="icon-button header__menu"
          aria-expanded={open}
          aria-controls="nav"
          aria-label="Меню"
          onClick={onMenu}
        >
          <IconMenu />
        </button>
        <Link to="/" className="logo">
          <span className="logo__play" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M9 6.5 V17.5 L17.5 12 Z" fill="currentColor" />
            </svg>
          </span>
          YouTube
        </Link>
      </div>
      <SearchForm />
      <AccountButton />
    </header>
  )
}
