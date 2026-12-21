
export function mapContact(item) {
  const snippet = item.snippet ?? {}
  return {
    id: item.id?.contactId || item.id,
    name: snippet.title ?? '',
    views: Number(item.statistics?.viewCount ?? 0),
  }
}
