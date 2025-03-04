import { useEffect } from 'react'
import { useAuth } from '@src/hooks'
import { useCheckin } from '@src/hooks/useCheckin'
import { Table, TableHead, TableRow } from '@src/components/ui/table'

// import { useLeave } from '@src/hooks/useLeave'

export const UserTable = () => {
  const { history, fetchHistory } = useCheckin()
  // const {fetchSingleRecord ,myLeaves} =useLeave()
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
    'Break In': '',
    'Break Out': '',
    'Worked Hrs': 0,
    'Break Time': '',
    'Office Hrs': '',
    Status: '',
    Remarks: '',
  }

  const DEFAULT_VALUE = '-'

  const employeeData =
    history?.attendanceHistory?.map(({ check_in_time, check_out_time, break_in_time, break_out_time, status, created_at }) => {
      const checkInDate = check_in_time ? new Date(check_in_time) : null
      const checkOutDate = check_out_time ? new Date(check_out_time) : null
      const breakInDate = break_in_time ? new Date(break_in_time) : null
      const breakOutDate = break_out_time ? new Date(break_out_time) : null

      // Determine the date and day based on the status
      const dateTime =
        status === 'holiday' || status === 'Holiday' || status === 'on-leave' ?
          created_at ? new Date(created_at)
          : null
        : checkInDate
      const date = dateTime ? dateTime.toISOString().split('T')[0] : ''
      const day = dateTime ? dateTime.toLocaleString('en-US', { weekday: 'long', timeZone: 'UTC' }) : ''

      const checkInTime =
        checkInDate ?
          `${String(checkInDate.getUTCHours()).padStart(2, '0')}:${String(checkInDate.getUTCMinutes()).padStart(2, '0')}`
        : ''

      const checkOutTime =
        checkOutDate ?
          `${String(checkOutDate.getUTCHours()).padStart(2, '0')}:${String(checkOutDate.getUTCMinutes()).padStart(2, '0')}`
        : ''

      const breakInTime =
        breakInDate ?
          `${String(breakInDate.getUTCHours()).padStart(2, '0')}:${String(breakInDate.getUTCMinutes()).padStart(2, '0')}`
        : ''

      const breakOutTime =
        breakOutDate ?
          `${String(breakOutDate.getUTCHours()).padStart(2, '0')}:${String(breakOutDate.getUTCMinutes()).padStart(2, '0')}`
        : ''

      let workedTime = DEFAULT_VALUE
      let breakTime = DEFAULT_VALUE

      if (checkInDate && checkOutDate) {
        const diffMs = checkOutDate.getTime() - checkInDate.getTime()
        const diffHrs = Math.floor(diffMs / (1000 * 60 * 60))
        const diffMins = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60))
        workedTime = `${String(diffHrs).padStart(2, '0')}:${String(diffMins).padStart(2, '0')}`
      }

      if (breakInDate && breakOutDate) {
        const breakDiffMs = breakOutDate.getTime() - breakInDate.getTime()
        const breakDiffHrs = Math.floor(breakDiffMs / (1000 * 60 * 60))
        const breakDiffMins = Math.floor((breakDiffMs % (1000 * 60 * 60)) / (1000 * 60))
        breakTime = `${String(breakDiffHrs).padStart(2, '0')}:${String(breakDiffMins).padStart(2, '0')}`
      }

      const timeStringToMinutes = (time: string): number => {
        const [hours, minutes] = time.split(':').map(Number)
        return hours * 60 + minutes
      }

      let totalWorkedTime: string | null = DEFAULT_VALUE

      if (workedTime !== DEFAULT_VALUE) {
        const workedMinutes = timeStringToMinutes(workedTime)
        let totalMinutes = workedMinutes

        if (breakTime !== DEFAULT_VALUE) {
          const breakMinutes = timeStringToMinutes(breakTime)
          totalMinutes = workedMinutes - breakMinutes
        }

        const totalHrs = Math.floor(totalMinutes / 60)
        const totalMins = totalMinutes % 60

        totalWorkedTime = `${String(totalHrs).padStart(2, '0')}:${String(totalMins).padStart(2, '0')}`
      }

      return {
        Date: date,
        Day: day,
        CheckIn: checkInTime,
        CheckOut: checkOutTime,
        'Break In': breakInTime,
        'Break Out': breakOutTime,
        WorkedHrs: totalWorkedTime,
        'Break Time': breakTime,
        'Office Hrs': status === 'Holiday' ? '-' : 9,
        status: status,
        Remarks: DEFAULT_VALUE,
      }
    }) || []

  console.log('employeess>>>>', employeeData)

  return (
    <div>
      <h3 className='bg-black px-3 py-1 font-primary text-base font-semibold text-white dark-theme:bg-white/95 dark-theme:text-black'>
        Check in Check out History
      </h3>
      <Table>
        <TableHead data={tableHeadData} />
        <TableRow data={employeeData} searchQuery={''} tdPaddingSmall={true}></TableRow>
      </Table>
    </div>
  )
}
