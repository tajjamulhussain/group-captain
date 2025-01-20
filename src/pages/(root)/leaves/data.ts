export const formatDate = (date: any) => {
  const dt = new Date(date)
  const month = (dt.getMonth() + 1).toString().padStart(2, '0')
  const day = dt.getDate().toString().padStart(2, '0')
  const year = dt.getFullYear()
  return `${month}-${day}-${year}`
}
export const leaveInitialData = {
  leaveType: '',
  reason: '',
  startDate: '',
  endDate: '',
}
