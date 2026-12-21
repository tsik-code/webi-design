import { useEffect, useRef, useState } from 'react'

export function ShareButton() {
  const [note, setNote] = useState('Поделиться')
  const timer = useRef(0)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  async function onShare() {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setNote('Ссылка скопирована')
    } catch {
      setNote('Не удалось скопировать')
    }
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setNote('Поделиться'), 1600)
  }

  return (
    <button type="button" className="chip" onClick={onShare}>
      {note}
    </button>
  )
}
