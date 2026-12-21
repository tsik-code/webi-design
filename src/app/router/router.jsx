import { createBrowserRouter } from 'react-router'
import { HistoryPage } from '../../pages/history/ui/HistoryPage.jsx'
import { HomePage } from '../../pages/home/ui/HomePage.jsx'
import { LikedPage } from '../../pages/liked/ui/LikedPage.jsx'
import { NotFoundPage, RouteError } from '../../pages/not-found/ui/NotFoundPage.jsx'
import { SearchPage } from '../../pages/search/ui/SearchPage.jsx'
import { WatchPage } from '../../pages/watch/ui/WatchPage.jsx'
import { AppShell } from '../../widgets/shell/ui/AppShell.jsx'

// Фронтенд сайта делится на два сектора:
// 1. без регистрации и авторизации
// 2. После регистрации и авторизации
  // Ключевые различия:
  //   1. Доступные маршруты: HomePage, SearchPage,
  //   2. Доступные маршруты: ...
export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppShell />,
    children: [
      { index: true, element: <HomePage />, errorElement: <RouteError /> },
      { path: 'results', element: <SearchPage />, errorElement: <RouteError /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])
