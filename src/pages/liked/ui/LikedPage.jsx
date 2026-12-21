import { useTitle } from '../../../shared/lib/useTitle.js'
import { EmptyState } from '../../../shared/ui/EmptyState.jsx'
import { ContactGrid } from '../../../widgets/feed/ui/ContactGrid.jsx'

export function LikedPage() {
  useTitle('Понравившиеся')
  const { liked } = useLibrary()

  return (
    <div className="page">
      <h1 className="page__title">Понравившиеся</h1>
      {liked.length ? (
        <ContactGrid contacts={liked} />
      ) : (
        <EmptyState title="Пока пусто" text="На странице видео нажмите «Нравится»." />
      )}
    </div>
  )
}
