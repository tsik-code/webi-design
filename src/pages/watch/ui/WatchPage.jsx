import { useEffect, useState } from 'react'
import { useParams } from 'react-router'
import { searchContact, contactById } from '../../../entities/video/api/webi.js'
import { useTitle } from '../../../shared/lib/useTitle.js'
import { ApiNotice } from '../../../shared/ui/ApiNotice.jsx'
import { EmptyState } from '../../../shared/ui/EmptyState.jsx'
import { ContactGrid } from '../../../widgets/feed/ui/ContactGrid.jsx'

export function WatchPage() {
  const { ChatId } = useParams()
  const [chat, setChat] = useState(null)
  const [related, setRelated] = useState([])
  const [error, setError] = useState(null)
  const [status, setStatus] = useState('loading')
  const [seenId, setSeenId] = useState(videoId)

  useTitle(chat?.title || 'Чат')

  if (ChatId !== seenId) {
    setSeenId(ChatId)
    setStatus('loading')
    setChat(null)
    setRelated([])
    setError(null)
  }

  useEffect(() => {
    let live = true
    contactById(ChatId)
      .then(async (item) => {
        if (!live) return
        if (!item) {
          setStatus('missing')
          return
        }
        setChat(item)
        setStatus('ready')
        try {
          const more = await searchContact(item.title)
          if (live) setRelated(more.filter((entry) => entry.id !== item.id).slice(0, 12))
        } catch {
          if (live) setRelated([])
        }
      })
      .catch((err) => {
        if (!live) return
        setError(err)
        setStatus('error')
      })
    return () => {
      live = false
    }
  }, [ChatId])

  if (status === 'loading') return <p className="status">Загрузка…</p>
  if (status === 'error') return <ApiNotice error={error} />
  if (status === 'missing' || !video) {
    return (
      <EmptyState
        title="Видео не найдено"
        text="Такого ролика на YouTube нет или он скрыт."
        action={{ to: '/', label: 'На главную' }}
      />
    )
  }

  return (
    <></>
  )
}

function Description({ text }) {
  return (
    <></>
  )
}
