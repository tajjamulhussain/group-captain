// import { useEffect } from 'react'
import { useEffect } from 'react'
import { useCheckin } from '@src/hooks/useCheckin'
import { dateFormat } from '@src/components/functions/functions'
import { Table, TableHead, TableRow } from '@src/components/ui/table'
import { tableHeadData } from '@src/components/userHomePage/userTable/data'

export const CheckinCheckoutTable = ({ page }: { page: any }) => {
  const { history } = useCheckin()
  const { fetchHistory } = useCheckin()

  const queryParams = new URLSearchParams(window.location.search)
  const id = queryParams.get('id')
  useEffect(() => {
    // fetchHistory(`attendence/history/${id}`)
    fetchHistory(`attendence/history/${id}?&page=${page} `)
  }, [])

  const attendanceHistory = history?.attendanceHistory ?? []
  const DEFAULT_VALUE = '-'
  const employeeData =
    attendanceHistory?.map(({ check_in_time, check_out_time, break_in_time, break_out_time, status, created_at, id }) => {
      const checkInDate = check_in_time ? new Date(check_in_time) : null
      const checkOutDate = check_out_time ? new Date(check_out_time) : null
      const breakInDate = break_in_time ? new Date(break_in_time) : null
      const breakOutDate = break_out_time ? new Date(break_out_time) : null

      const dateTime =
        status === 'holiday' || status === 'Holiday' || status === 'on-leave' || status === 'check-in-missing' ?
          created_at ? new Date(created_at)
          : null
        : checkInDate

      const date = dateFormat(dateTime)
      // const day = dateTime ? dateTime.toLocaleString('en-US', { weekday: 'long', timeZone: 'UTC' }) : ''

      const formatTime = (date: Date | null): string =>
        date ? `${String(date.getUTCHours()).padStart(2, '0')}:${String(date.getUTCMinutes()).padStart(2, '0')}` : ''

      const checkInTime = formatTime(checkInDate)
      const checkOutTime = formatTime(checkOutDate)
      const breakInTime = formatTime(breakInDate)
      const breakOutTime = formatTime(breakOutDate)

      let workedTime = DEFAULT_VALUE
      let breakTime = DEFAULT_VALUE

      if (checkInDate && checkOutDate) {
        const diffMs = checkOutDate.getTime() - checkInDate.getTime()
        const diffHrs = Math.floor(diffMs / (1000 * 60 * 60))
        const diffMins = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60))
        workedTime = `${String(diffHrs).padStart(2, '0')}:${String(diffMins).padStart(2, '0')}`
      }

      if (breakInDate && breakOutDate) {
        const breakDiffMs = breakInDate.getTime() - breakOutDate.getTime()

        const breakDiffHrs = Math.floor(breakDiffMs / (1000 * 60 * 60))
        const breakDiffMins = Math.floor((breakDiffMs % (1000 * 60 * 60)) / (1000 * 60))
        breakTime = `${String(breakDiffHrs).padStart(2, '0')}:${String(breakDiffMins).padStart(2, '0')}`
      }

      let totalWorkedTime: string | null = DEFAULT_VALUE

      if (workedTime !== DEFAULT_VALUE) {
        totalWorkedTime = workedTime
      }

      return {
        id,
        Date: date,
        // Day: day,
        CheckIn: checkInTime,
        CheckOut: checkOutTime,
        'Break Out': breakOutTime,
        'Break In': breakInTime,
        'Break Time': breakTime,
        WorkedHrs: totalWorkedTime,
        'Office Hrs': status === 'Holiday' ? '-' : 9,
        status: status,
        // Remarks: DEFAULT_VALUE,
      }
    }) || []
  return (
    <>
      <Table>
        <TableHead data={tableHeadData} />
        <TableRow data={employeeData} rowClickNavigatePath='/attendance' searchQuery={''} tdPaddingSmall={true}></TableRow>
      </Table>
    </>
  )
}
