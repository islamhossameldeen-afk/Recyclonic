export function setSessionItem(key: string, value: any, ttlHours: number) {
  const now = new Date()
  const item = {
    value,
    expiry: now.getTime() + ttlHours * 60 * 60 * 1000,
  }
  sessionStorage.setItem(key, JSON.stringify(item))
}

export function getSessionItem(key: string) {
  const itemStr = sessionStorage.getItem(key)
  if (!itemStr) return null

  const item = JSON.parse(itemStr)
  const now = new Date()

  if (now.getTime() > item.expiry) {
    sessionStorage.removeItem(key)
    return null
  }
  return item.value
}
