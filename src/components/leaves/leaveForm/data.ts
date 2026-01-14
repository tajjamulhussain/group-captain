export const LeaveTypeData = [
  // { id: 1, name: 'Select leave type' },
  { id: 2, name: 'annual' },
  { id: 3, name: 'casual' },
  { id: 4, name: 'umrah' },
]
export const leaveDurationData = [
  { id: 1, name: 'Full Day', value: 1.0 },
  { id: 2, name: 'First Half', value: 0.5 },
  { id: 3, name: 'Second Half', value: 0.25 },
]
export const ReasonTypeData = [
  // { id: 1, name: 'Select reason' },
  { id: 2, name: 'Sick Leave' },
  { id: 3, name: 'Urgent work' },
  { id: 4, name: 'Medical Issue' },
  { id: 5, name: 'Wedding' },
  { id: 6, name: 'Maternity ' },
  { id: 7, name: 'Umrah' },
]
export const formatDate = (date: any) => {
  const dt = new Date(date)
  const month = (dt.getMonth() + 1).toString().padStart(2, '0')
  const day = dt.getDate().toString().padStart(2, '0')
  const year = dt.getFullYear()

  return `${year}-${month}-${day}`
}
export const leaveInitialData = {
  leaveType: '',
  // leaveDuration: 1.0,
  reason: '',
  startDate: '',
  endDate: '',
}
