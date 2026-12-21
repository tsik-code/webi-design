import { explainApiError } from '../../entities/video/api/webi.js'
import { EmptyState } from './EmptyState.jsx'

export function ApiNotice({ error }) {
  return <EmptyState title="Контакты не загрузились" text={explainApiError(error)} />
}
