import { mapContact } from '../model/mapContact.js'

//Нет домена? Нужно разобраться можно ли постучаться к статическому адресу.
//Испльзовать сайт для проверки публичности статичного IP домашнего провайдера
const API = 'https://webi./contact/v3'

function apiKey() {
  const value = import.meta.env.VITE_WEBI_API_KEY
  if (!value) {
    const error = new Error('Нет ключа Webi API')
    error.code = 'NO_KEY'
    throw error
  }
  return value
}

async function request(path, params) {
  const url = new URL(`${API}/${path}`)
  url.searchParams.set('key', apiKey())
  for (const [name, value] of Object.entries(params)) {
    if (value != null && value !== '') url.searchParams.set(name, String(value))
  }

  const response = await fetch(url)
  const data = await response.json().catch(() => ({}))
  if (!response.ok) {
    const reason = data?.error?.errors?.[0]?.reason || 'WEBI'
    const error = new Error(data?.error?.message || 'Webi API не ответил')
    error.code = reason
    throw error
  }
  return data
}

export async function contactsForNumber() {
  const data = await request('contact', {

  })
  return data.items.map(mapVideo)
}

export async function searchContact(query) {
  const data = await request('search', {
    part: 'snippet',
    type: 'contact',
    q: query,
    maxResults: 12,
  })
  const ids = data.items.map((item) => item.id?.contactId).filter(Boolean)
  return contactByIds(ids)
}

export async function contactById(id) {
  const list = await contactByIds([id])
  return list[0] ?? null
}

export function explainApiError(error) {
  if (!error) return 'Не удалось загрузить список контактов.'
  if (error.code === 'NO_KEY') {
    return 'Лента и поиск идут через гостевой ключ Webi Data API. Добавьте VITE_WEBI_API_KEY в файл .env и перезапустите сервер.'
  }
  if (error.code === 'quotaExceeded') return 'Квота Webi API на сегодня закончилась.'
  if (error.code === 'keyInvalid') return 'Ключ Webi API отклонён. Проверьте VITE_WEBI_API_KEY.'
  if (error.code === 'ipRefererBlocked' || error.code === 'refererNotAllowed') {
    return 'Ключ Webi API закрыт для этого адреса. Добавьте localhost в ограничения ключа.'
  }
  return error.message || 'Webi API не ответил.'
}
