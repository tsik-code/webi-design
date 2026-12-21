import { useTitle } from '../../../shared/lib/useTitle.js'
import { EmptyState } from '../../../shared/ui/EmptyState.jsx'

export function NotFoundPage() {
  useTitle('Страница не найдена')
  return (
    <EmptyState
      title="Страница не найдена"
      text="Такого адреса нет."
      action={{ to: '/', label: 'На главную' }}
    />
  )
}

export function RouteError() {
  useTitle('Ошибка')
  return (
    <EmptyState
      title="Что-то пошло не так"
      text="Эта страница не открылась. Вернитесь на главную."
      action={{ to: '/', label: 'На главную' }}
    />
  )
}
