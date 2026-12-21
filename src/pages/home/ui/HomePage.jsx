import { useEffect, useState } from 'react'
import { useTitle } from '../../../shared/lib/useTitle.js'
import { ApiNotice } from '../../../shared/ui/ApiNotice.jsx'
import { ContactGrid } from '../../../widgets/feed/ui/ContactGrid.jsx'

export function HomePage() {
  useTitle('Главная')
  const [videos, setVideos] = useState([])
  const [error, setError] = useState(null)
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    let live = true
    popularVideos()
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
  }, [])

  if (status === 'loading') return <p className="status">Загрузка…</p>
  if (status === 'error') return <ApiNotice error={error} />
  return <VideoGrid videos={videos} />
}
