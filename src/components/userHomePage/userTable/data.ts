export const tableHeadData = {
  Date: '',
  // Day: '',
  'Check In': '',
  'Check Out': '',
  'Break Out': '',
  'Break In': '',
  'Break Time': '',
  'Worked Hrs': 0,

  'Office Hrs': '',
  Status: '',
  // Remarks: '',
}
export const formatDateee = (date: Date | null): string => {
  if (!date) return '-'

  const day = date.getUTCDate()
  const month = date.toLocaleString('en-US', { month: 'long', timeZone: 'UTC' })
  const year = date.getUTCFullYear()

  const getOrdinal = (day: number): string => {
    if (day > 3 && day < 21) return 'th' // 11th, 12th, 13th, etc.
    switch (day % 10) {
      case 1:
        return 'st'
      case 2:
        return 'nd'
      case 3:
        return 'rd'
      default:
        return 'th'
    }
  }

  return `${day}${getOrdinal(day)} ${month}, ${year}`
}
