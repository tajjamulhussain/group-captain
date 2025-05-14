import { useEffect, useState } from 'react'
import { useAuth } from '@src/hooks'
import { useCheckin } from '@src/hooks/useCheckin'
import { Button } from '@src/components/ui/button'
import { Table, TableHead, TableRow } from '@src/components/ui/table'
import { formatDateee, tableHeadData } from '@src/components/userHomePage/userTable/data'

export const UserTable = () => {
  const { history, fetchHistory, pagination } = useCheckin()

  const { user } = useAuth()
  const [page, setPage] = useState(1)
  const [filter, setFilter] = useState('all')
  const [selectedDate, setSelectedDate] = useState<any>()
  const [endDate, setEndDate] = useState<any>()

  const queryParams = new URLSearchParams(window.location.search)
  const id = queryParams.get('id')
  const idd = id ? id : user?.id
  const adminHrManagerrole = user?.roles[0].name === 'admin' || user?.roles[0].name === 'manager' || user?.roles[0].name === 'hr'

  useEffect(() => {
    adminHrManagerrole && filter === 'less_than_9_hours' ?
      fetchHistory(`attendence/history/${idd}?less_than_9_hours=true&page=${page}`)
    : adminHrManagerrole && filter === 'checked-out-missing' ?
      fetchHistory(`attendence/history/${idd}?status=checked-out-missing&page=${page}`)
    : adminHrManagerrole && filter === 'holiday' ? fetchHistory(`attendence/history/${idd}?status=holiday&page=${page}`)
    : filter === 'all' ? fetchHistory(`attendence/history/${idd}?page=${page}`)
    : adminHrManagerrole && filter === 'date' ? fetchHistory(`attendence/history/${idd}?date=${selectedDate}&page=${page}`)
    : ''
  }, [id, page, filter, selectedDate])

  const attendanceHistory = history?.attendanceHistory ?? []
  console.log('history', history)
  const DEFAULT_VALUE = '-'
  const employeeData =
    attendanceHistory?.map(({ check_in_time, check_out_time, break_in_time, break_out_time, status, created_at, id }) => {
      const checkInDate = check_in_time ? new Date(check_in_time) : null
      const checkOutDate = check_out_time ? new Date(check_out_time) : null
      const breakInDate = break_in_time ? new Date(break_in_time) : null
      const breakOutDate = break_out_time ? new Date(break_out_time) : null

      const dateTime =
        status === 'holiday' || status === 'Holiday' || status === 'on-leave' ?
          created_at ? new Date(created_at)
          : null
        : checkInDate

      const date = formatDateee(dateTime)
      const day = dateTime ? dateTime.toLocaleString('en-US', { weekday: 'long', timeZone: 'UTC' }) : ''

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
        const breakDiffMs = breakOutDate.getTime() - breakInDate.getTime()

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

  const totalPages = pagination?.last_page ?? 1

  return (
    <div>
      <h3 className='bg-black px-3 py-1 font-primary text-xl font-semibold text-white dark-theme:bg-white/95 dark-theme:text-black'>
        Check in Check out History
      </h3>
      {adminHrManagerrole && (
        <div className='my-4 flex gap-4'>
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className='rounded border px-2 py-1 dark-theme:bg-black dark-theme:!text-white'
          >
            <option value='all'>All</option>
            <option value='holiday'>Check-in Missing</option>
            <option value='checked-out-missing'>Check-out Missing</option>
            <option value='less_than_9_hours'>Hours Not Completed</option>
            <option value='date'>Date Filter</option>
          </select>
          <div className='flex items-center justify-between'>
            {filter === 'date' && (
              <>
                <input
                  type='date'
                  className='rounded border px-2 py-1 dark-theme:bg-black dark-theme:!text-white'
                  onChange={(e) => setSelectedDate(e.target.value)}
                />
                <input
                  type='date'
                  className='rounded border px-2 py-1 dark-theme:bg-black dark-theme:!text-white'
                  onChange={(e) => setEndDate(e.target.value)}
                />
              </>
            )}
            <h4>Totoal {history?.attendanceHistory.length} </h4>
          </div>
        </div>
      )}

      <Table>
        <TableHead data={tableHeadData} />
        <TableRow data={employeeData} rowClickNavigatePath='/attendance' searchQuery={''} tdPaddingSmall={true}></TableRow>
      </Table>
      <div className='mt-4 flex justify-center gap-2 text-white'>
        <Button
          icon={'chevron-left'}
          size='xs'
          shadow='md'
          variant='flat'
          rounded='md'
          onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
          disabled={page === 1}
        />
        <Button
          className={`cursor-default rounded border-none bg-foreground px-3 py-1 text-background transition`}
          size='xs'
          shadow='md'
          variant='flat'
          rounded='full'
        >
          {pagination?.current_page}
        </Button>

        <Button
          icon={'chevron-right'}
          size='xs'
          shadow='md'
          variant='flat'
          rounded='md'
          onClick={() => setPage((prev) => Math.min(prev + 1, totalPages))}
          disabled={page === totalPages}
        />
      </div>
    </div>
  )
}
