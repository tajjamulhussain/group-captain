export const ReasonTypeData = [
  // { id: 1, name: 'Select reason' },
  { id: 2, name: 'Sick' },
  { id: 3, name: 'Urgent work' },
  { id: 4, name: 'Medical Issue' },
  { id: 5, name: 'Wedding' },
  { id: 6, name: 'Maternity ' },
  { id: 7, name: 'Umrah' },
]
// export const formatDate = (date: any) => {
//   const dt = new Date(date)
//   const month = (dt.getMonth() + 1).toString().padStart(2, '0')
//   const day = dt.getDate().toString().padStart(2, '0')
//   const year = dt.getFullYear()
//   // return `${month}-${day}-${year}`
//   return `${year}-${month}-${day}`
// }

export const formatDate = (dateString: string): string => {
  const date = new Date(dateString)

  // Adjust to UTC to ensure consistent formatting
  const year = date.getUTCFullYear()
  const month = (date.getUTCMonth() + 1).toString().padStart(2, '0')
  const day = date.getUTCDate().toString().padStart(2, '0')

  return `${year}-${month}-${day}`
}
export const wfhInitialData = {
  reason: '',
  startDate: '',
  endDate: '',
  equipment: false,
}
