import { NavLink } from 'react-router'

import { primaryNav } from '../../../shared/config/navigation.js'
import { IconHistory, IconHome, IconLike } from '../../../shared/ui/icons.jsx'

//Обнивить ../../shared/ui/icons.jsx
const icons = {
  home: IconHome,
  history: IconHistory,
  like: IconLike,
}

export function Sidebar({ onNavigate }) {
  return (
    <aside id="nav" className="sidebar" aria-label="Разделы">
      <nav className="nav">
        {primaryNav.map((item) => {

          //Обнивить ../../shared/ui/icons.jsx
          const Icon = icons[item.icon]
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => (isActive ? 'nav__link is-active' : 'nav__link')}
              onClick={onNavigate}
            >
              <Icon />
              {item.label}
            </NavLink>
          )
        })}
      </nav>
    </aside>
  )
}
