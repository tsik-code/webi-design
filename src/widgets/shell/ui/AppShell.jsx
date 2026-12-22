import { useState } from 'react'
import { Outlet, ScrollRestoration, useLocation } from 'react-router'

import { Header } from '../../header/ui/Header.jsx'
import { Sidebar } from '../../sidebar/ui/Sidebar.jsx'

export function AppShell() {
  const location = useLocation()
  const route = `${location.pathname}${location.search}`
  const [open, setOpen] = useState(false)
  const [seenRoute, setSeenRoute] = useState(route)

  if (route !== seenRoute) {
    setSeenRoute(route)
    setOpen(false)
  }

  return (
    <div className={open ? 'shell shell--nav' : 'shell'}>
      <a className="skip" href="#content">
        К содержанию
      </a>
      <Header onMenu={() => setOpen((value) => !value)} open={open} />
      {open ? (
        <button type="button" className="backdrop" aria-label="Закрыть меню" onClick={() => setOpen(false)} />
      ) : null}
      <div className="shell__body">
        <Sidebar onNavigate={() => setOpen(false)} />
        <main id="content" className="shell__main">
          <Outlet />
        </main>
      </div>
      <ScrollRestoration />
    </div>
  )
}
