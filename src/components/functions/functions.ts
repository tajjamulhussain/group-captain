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
export const formatedDate = (dateInput: Date) => {
  const date = new Date(dateInput)
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0') // Months are zero-based
  const day = String(date.getDate()).padStart(2, '0') // Pad single digits with 0
  return `${year}-${month}-${day}`
}
export const formatDater = (date: Date): string => {
  // First, ensure the input is actually a Date object
  if (!(date instanceof Date) || isNaN(date.getTime())) {
    throw new Error('Invalid date object provided')
  }

  const ordinalSuffix = (day: number): string => {
    const j = day % 10,
      k = day % 100
    if (j === 1 && k !== 11) return 'st'
    if (j === 2 && k !== 12) return 'nd'
    if (j === 3 && k !== 13) return 'rd'
    return 'th'
  }

  const day = date.getDate() // Correct method
  const month = date.toLocaleString('en-US', { month: 'long' })
  const year = date.getFullYear()

  return `${day}${ordinalSuffix(day)} ${month}, ${year}`
}
export const dateFormat = (date: any): string | null => {
  if (!date) return null
  const parsedDate = new Date(date)
  if (isNaN(parsedDate.getTime())) {
    return '-' // Fallback for invalid dates
  }
  return parsedDate.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}
