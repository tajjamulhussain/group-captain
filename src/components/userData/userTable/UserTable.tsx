import { useEffect } from 'react'
import { useAuth } from '@src/hooks'
import { useCheckin } from '@src/hooks/useCheckin'
import { Table, TableHead, TableRow } from '@src/components/ui/table'

export const UserTable = () => {
  const { history, fetchHistory } = useCheckin()
  const { user } = useAuth()

  const queryParams = new URLSearchParams(window.location.search)
  const id = queryParams.get('id')
  const idd = id ? id : user?.id

  useEffect(() => {
    fetchHistory(`attendence/history/${idd}`)
  }, [id])

  const tableHeadData = {
    Date: '',
    Day: '',
    'Check In': '',
    'Check Out': '',
    'Break Out': '',
    'Break In': '',
    'Total Break Time': '',
    'Worked Hrs': 0,
    'Worked Mins': 0,
    'Office Hrs': '',
    Reason: '',
    Remarks: '',
  }

  const DEFAULT_VALUE = '-'
  const employeeUserFilteredData =
    history?.attendanceHistory?.map(({ check_in_time, check_out_time }) => {
      const checkInDate = check_in_time ? new Date(check_in_time) : null
      const checkOutDate = check_out_time ? new Date(check_out_time) : null

      // Extract date, day, and time from check_in_time (if available)
      const date = checkInDate ? checkInDate.toISOString().split('T')[0] : ''
      const day = checkInDate ? checkInDate.toLocaleString('en-US', { weekday: 'long', timeZone: 'UTC' }) : ''
      const checkInTime =
        checkInDate ?
          `${String(checkInDate.getUTCHours()).padStart(2, '0')}:${String(checkInDate.getUTCMinutes()).padStart(2, '0')}`
        : ''
      const checkOutTime =
        checkOutDate ?
          `${String(checkOutDate.getUTCHours()).padStart(2, '0')}:${String(checkOutDate.getUTCMinutes()).padStart(2, '0')}`
        : ''

      let workedHrs = DEFAULT_VALUE
      let workedMins = DEFAULT_VALUE
      if (checkInDate && checkOutDate) {
        const diffInMs = checkOutDate.getTime() - checkInDate.getTime()
        const diffInHrs = Math.floor(diffInMs / (1000 * 60 * 60))
        const diffInMins = Math.floor((diffInMs % (1000 * 60 * 60)) / (1000 * 60))
        workedHrs = diffInHrs.toString() // Convert to string
        workedMins = diffInMins.toString() // Convert to string
      }

      return {
        Date: date,
        Day: day,
        'Check In': checkInTime,
        'Check Out': checkOutTime,
        'Break Out': DEFAULT_VALUE,
        'Break In': DEFAULT_VALUE,
        'Total Break Time': DEFAULT_VALUE,
        'Worked Hrs': workedHrs,
        'Worked Mins': workedMins,
        'Office Hrs': 9,
        Reason: DEFAULT_VALUE,
        Remarks: DEFAULT_VALUE,
      }
    }) || []

  return (
    <div>
      <h3 className='bg-black px-3 py-1 font-primary text-xl font-semibold text-white dark-theme:bg-white/95 dark-theme:text-black'>
        Check in Check out History
      </h3>
      <Table>
        <TableHead data={tableHeadData} />
        <TableRow data={employeeUserFilteredData} searchQuery={''}></TableRow>
      </Table>
    </div>
  )
}
