import { useTitle } from '../../../shared/lib/useTitle.js'
import { EmptyState } from '../../../shared/ui/EmptyState.jsx'
import { ContactGrid } from '../../../widgets/feed/ui/ContactGrid.jsx'

export function HistoryPage() {
  useTitle('История')
  const { history } = useLibrary()

  return (
    <div className="page">
      <h1 className="page__title">История</h1>
      {history.length ? (
        <ContactGrid contacts={history} />
      ) : (
        <EmptyState title="История пуста" text="Откройте чат, и он появится здесь." />
      )}
    </div>
  )
}
