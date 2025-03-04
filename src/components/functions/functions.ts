export const formatDate = (dateString: string | null | undefined): string | null => {
  if (!dateString) return null
  const date = new Date(dateString)
  const day = date.getDate()
  const month = date.toLocaleString('default', { month: 'long' })
  const year = date.getFullYear()
  return `${day} ${month} ${year}`
}
export const formatTimeFromTimestamp = (timestamp: any) => {
  if (!timestamp) return ''
  const date = new Date(timestamp)
  const hours = date.getUTCHours().toString().padStart(2, '0')
  const minutes = date.getUTCMinutes().toString().padStart(2, '0')
  return `${hours}:${minutes}`
}
