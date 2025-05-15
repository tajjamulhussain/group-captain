import { useEffect, useState } from 'react'
import { Search, X } from 'lucide-react'
import { useAuth } from '@src/hooks'
import { useCheckin } from '@src/hooks/useCheckin'
import { Button } from '@src/components/ui/button'
import { DatePick } from '@src/components/ui/datePick/DatePick'
import { Table, TableHead, TableRow } from '@src/components/ui/table'
import { formatDateee, tableHeadData } from '@src/components/userHomePage/userTable/data'

export const UserTable = () => {
  const { history, fetchHistory, pagination } = useCheckin()

  const { user } = useAuth()
  const [page, setPage] = useState(1)
  const [filter, setFilter] = useState('all')
  const [fromDate, setFromDate] = useState<any>()
  const [toDate, setToDate] = useState<any>()

  const queryParams = new URLSearchParams(window.location.search)
  const id = queryParams.get('id')
  const idd = id ? id : user?.id
  const adminHrManagerrole = user?.roles[0].name === 'admin' || user?.roles[0].name === 'manager' || user?.roles[0].name === 'hr'

  const getFetchUrl = () => {
    if (adminHrManagerrole) {
      if (filter === 'less_than_9_hours') return `attendence/history/${idd}?less_than_9_hours=true&page=${page}`
      if (filter === 'checked-out-missing') return `attendence/history/${idd}?status=checked-out-missing&page=${page}`
      if (filter === 'check-in-missing') return `attendence/history/${idd}?status=check-in-missing&page=${page}`
    }
    if (filter === 'all') return `attendence/history/${idd}?page=${page}`
    return ''
  }

  const handleRemoveSearch = () => {
    setFromDate(null)
    setToDate(null)
    const url = getFetchUrl()
    if (url) fetchHistory(url)
  }

  const handleChangeSelect = (e: any) => {
    setFromDate(null)
    setToDate(null)
    setPage(1)
    setFilter(e.target.value)
  }

  useEffect(() => {
    const url = getFetchUrl()
    if (url) fetchHistory(url)
  }, [id, page, filter])

  const handleDateSearch = () => {
    filter === 'less_than_9_hours' ?
      fetchHistory(`attendence/history/${idd}?fromDate=${fromDate}&toDate=${toDate}&less_than_9_hours=true&page=${page} `)
    : filter === 'all' ? fetchHistory(`attendence/history/${idd}?fromDate=${fromDate}&toDate=${toDate}&page=${page} `)
    : fetchHistory(`attendence/history/${idd}?fromDate=${fromDate}&toDate=${toDate}&status=${filter}&page=${page} `)
  }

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
  function formatedDate(dateInput: Date) {
    const date = new Date(dateInput)
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0') // Months are zero-based
    const day = String(date.getDate()).padStart(2, '0') // Pad single digits with 0
    return `${year}-${month}-${day}`
  }
  const totalPages = pagination?.last_page ?? 1
  console.log('selectedDate', fromDate)
  console.log('toDate', toDate)
  return (
    <div>
      <h3 className='bg-black px-3 py-1 font-primary text-xl font-semibold text-white dark-theme:bg-white/95 dark-theme:text-black'>
        Check in Check out History
      </h3>
      {adminHrManagerrole && (
        <div className='mr-3 flex items-center justify-between'>
          <div className='my-4 flex items-end gap-4'>
            <select
              value={filter}
              onChange={handleChangeSelect}
              className='rounded border px-2 py-1 dark-theme:bg-black dark-theme:!text-white'
            >
              <option value='all'>All</option>
              <option value='check-in-missing'>Check-in Missing</option>
              <option value='checked-out-missing'>Check-out Missing</option>
              <option value='less_than_9_hours'>Hours Not Completed</option>
              {/* <option value='date'>Date Filter</option> */}
            </select>
            <div className='flex items-center space-x-1 sm:space-x-2'>
              {/* <input
                type='date'
                value={selectedDate || ''}
                className='rounded border px-2 py-1 dark-theme:bg-black dark-theme:!text-white'
                onChange={(e) => setSelectedDate(e.target.value)}
              /> */}
              <div>
                <DatePick
                  handleChange={(e: any) => setFromDate(formatedDate(e))}
                  label=''
                  placeholder='From Date'
                  selectedDate={fromDate || ''}
                  name='fromDate'
                />
              </div>
              {/* <input
                type='date'
                value={toDate || ''}
                className='rounded border px-2 py-1 dark-theme:bg-black dark-theme:!text-white'
                onChange={(e) => setToDate(e.target.value)}
              /> */}
              <div>
                <DatePick
                  handleChange={(e: any) => setToDate(formatedDate(e))}
                  label=''
                  placeholder='To Date'
                  selectedDate={toDate || ''}
                  name='toDate'
                />
              </div>
              <div className='space-x-1'>
                <Button size='xs' onClick={handleRemoveSearch}>
                  <X size={11} />
                </Button>

                <Button size='xs' onClick={handleDateSearch}>
                  <Search size={11} />
                </Button>
              </div>
            </div>
          </div>

          <h4 className='space-x-1 font-sans text-lg'>
            <span className='font-medium'>Total </span> <span className='font-bold'>{pagination?.total} </span>
          </h4>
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
