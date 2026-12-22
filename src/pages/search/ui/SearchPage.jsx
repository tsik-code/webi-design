import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router'

import { useTitle } from '../../../shared/lib/useTitle.js'
import { ApiNotice } from '../../../shared/ui/ApiNotice.jsx'
import { EmptyState } from '../../../shared/ui/EmptyState.jsx'
import { ContactGrid } from '../../../widgets/feed/ui/ContactGrid.jsx'
import { searchContact } from '../../../entities/video/api/webi.js'

export function SearchPage() {
  const [params] = useSearchParams()
  const query = (params.get('search_query') ?? '').trim()
  useTitle(query ? query : 'Поиск')
  const [videos, setVideos] = useState([])
  const [error, setError] = useState(null)
  const [status, setStatus] = useState(query ? 'loading' : 'idle')
  const [seenQuery, setSeenQuery] = useState(query)

  if (query !== seenQuery) {
    setSeenQuery(query)
    setVideos([])
    setError(null)
    setStatus(query ? 'loading' : 'idle')
  }

  useEffect(() => {
    if (!query) return undefined
    let live = true
    searchVideos(query)
      .then((list) => {
        if (!live) return
        setVideos(list)
        setStatus('ready')
      })
      .catch((err) => {
        if (!live) return
        setError(err)
        setStatus('error')
      })
    return () => {
      live = false
    }
  }, [query])

  if (!query) {
    return <EmptyState title="Введите запрос" text="Поиск идёт через YouTube API с гостевого ключа, без входа в аккаунт." />
  }
  if (status === 'loading') return <p className="status">Загрузка…</p>
  if (status === 'error') return <ApiNotice error={error} />
  if (!videos.length) {
    return <EmptyState title="Ничего не найдено" text={`По запросу «${query}» видео нет.`} />
  }

  return (
    <div className="page">
      <h1 className="page__title">Результаты по запросу «{query}»</h1>
      <VideoGrid videos={videos} />
    </div>
  )
}
