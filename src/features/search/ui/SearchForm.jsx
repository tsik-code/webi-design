import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router'

export function SearchForm() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const query = params.get('search_query') ?? ''
  const [value, setValue] = useState(query)
  const [seenQuery, setSeenQuery] = useState(query)

  if (query !== seenQuery) {
    setSeenQuery(query)
    setValue(query)
  }

  function onSubmit(event) {
    event.preventDefault()
    const next = value.trim()
    if (!next) {
      navigate('/')
      return
    }
    const search = new URLSearchParams({ search_query: next })
    navigate(`/results?${search.toString()}`)
  }

  return (
    <form className="search" role="search" onSubmit={onSubmit}>
      <label className="sr" htmlFor="search-query">
        Поиск
      </label>
      <input
        id="search-query"
        name="search_query"
        value={value}
        autoComplete="off"
        enterKeyHint="search"
        placeholder="Поиск"
        onChange={(event) => setValue(event.target.value)}
      />
      <button type="submit" aria-label="Поиск">
        <svg viewBox="0 0 24 24" className="search__icon" aria-hidden="true">
          <circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" strokeWidth="2" />
          <path d="M15.5 15.5 L20 20" fill="none" stroke="currentColor" strokeWidth="2" />
        </svg>
      </button>
    </form>
  )
}
