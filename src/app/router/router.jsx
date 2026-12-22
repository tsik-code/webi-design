import { createBrowserRouter } from 'react-router'
import { Profiler } from 'react'

import { AppShell } from '../../widgets/shell/ui/AppShell.jsx'
import { HomePage } from '../../pages/home/ui/HomePage.jsx'
import { SearchPage } from '../../pages/search/ui/SearchPage.jsx'
import { DatePage } from '../../pages/date/ui/DatePage.jsx'
import { AnonimChatPage } from '../../pages/anchat/ui/AnonimChatPage.jsx'
import { ChatsPage } from '../../pages/chats/ui/ChatsPage.jsx'
import { GroupsPage } from '../../pages/groups/ui/Groupspage.jsx'
import { ChanelsPage } from '../../pages/chanels/ui/ChanelsPage.jsx'
import { ProfilePage } from '../../pages/profile/ui/ProfilePage.jsx'
import { SettingsPage } from '../../pages/settings/ui/SettingsPage.jsx'

import { NotFoundPage, RouteError } from '../../pages/not-found/ui/NotFoundPage.jsx'
// Текущий комит индексирует 11 новых страниц

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppShell />,
    children: [
      // Статические страницы до и после регистрации(авторизации)
      { index: true, element: <HomePage />, errorElement: <RouteError /> },
      { path: 'results', element: <SearchPage />, errorElement: <RouteError /> },

      // Пользовательские взаимодействия
      { path: 'date', element: <DatePage/>, errorElement: <RouteError/>},
      { path: 'anchat', element: <AnonimChatPage/>, errorElement: <RouteError/>},
      { path: 'chats', element: <ChatsPage/>, errorElement: <RouteError/>},
      { path: 'chat&{id:}', element: <ChatwithPage/>, errorElement: <RouteError/>},
      { path: 'groups', element: <GroupsPage/>, errorElement: <RouteError/>},
      { path: 'group&{id:}', element: <GroupwithPage/>, errorElement: <RouteError/>},
      { path: 'chanels', element: <ChanelsPage/>, errorElement: <RouteError/>},
      { path: 'chanel&{id:}', element: <ChanelwithPage/>, errorElement: <RouteError/>},
      { path: 'profile', element: <ProfilePage/>, errorElement: <RouteError/>},
      { path: 'settings', element: <SettingsPage/>, errorElement: <RouteError/>},

      // Страницы ИИ
      { path: 'AI', element: <AIPage/>, errorElement: <RouteError/>},

      // Страницы ошибок
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])
