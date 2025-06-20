import { useEffect, useState } from 'react'
import { Search, X } from 'lucide-react'
import { useAuth } from '@src/hooks'
import { useCheckin } from '@src/hooks/useCheckin'
import { dateFormat } from '@src/components/functions/functions'
import { Button } from '@src/components/ui/button'
import { DatePick } from '@src/components/ui/datePick/DatePick'
import { Input } from '@src/components/ui/input/Input'
import { Table, TableHead, TableRow } from '@src/components/ui/table'
import { tableHeadData } from '@src/components/userHomePage/userTable/data'

export const UserTable = ({ header = true }: { header?: boolean }) => {
  const { history, fetchHistory, pagination } = useCheckin()

  const { user } = useAuth()
  const [page, setPage] = useState(1)
  const [filter, setFilter] = useState('all')
  const [fromDate, setFromDate] = useState<any>()
  const [toDate, setToDate] = useState<any>()
  const [recordLength, setRecordLength] = useState<any>(null)

  const queryParams = new URLSearchParams(window.location.search)
  const id = queryParams.get('id')
  const idd = id ? id : user?.id
  const adminHrManagerrole = user?.roles[0].name === 'admin' || user?.roles[0].name === 'manager' || user?.roles[0].name === 'hr'

  let limitLength = recordLength ? recordLength : 7

  const getFetchUrl = () => {
    if (adminHrManagerrole) {
      if (filter === 'less_than_9_hours')
        return `attendence/history/${idd}?fromDate=${fromDate}&toDate=${toDate}&less_than_9_hours=true&limit=${limitLength}&page=${page}`
      if (filter === 'checked-out-missing')
        return `attendence/history/${idd}?fromDate=${fromDate}&toDate=${toDate}&status=checked-out-missing&limit=${limitLength}&page=${page}`
      if (filter === 'check-in-missing')
        return `attendence/history/${idd}?fromDate=${fromDate}&toDate=${toDate}&status=check-in-missing&limit=${limitLength}&page=${page}`
    }
    if (filter === 'all')
      return `attendence/history/${idd}?fromDate=${fromDate}&toDate=${toDate}&limit=${limitLength}&page=${page}`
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
      fetchHistory(
        `attendence/history/${idd}?fromDate=${fromDate}&toDate=${toDate}&less_than_9_hours=true&limit=${limitLength}&page=${page} `,
      )
    : filter === 'all' ?
      fetchHistory(`attendence/history/${idd}?fromDate=${fromDate}&toDate=${toDate}&limit=${limitLength}&page=${page} `)
    : fetchHistory(
        `attendence/history/${idd}?fromDate=${fromDate}&toDate=${toDate}&status=${filter}&limit=${limitLength}&page=${page} `,
      )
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

  function formatedDate(dateInput: Date) {
    const date = new Date(dateInput)
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0') // Months are zero-based
    const day = String(date.getDate()).padStart(2, '0') // Pad single digits with 0
    return `${year}-${month}-${day}`
  }
  const totalPages = pagination?.last_page ?? 1

  const handlePageIncDec = (incDec: string) => {
    if (incDec === 'dec') {
      setPage((prev) => Math.max(prev - 1, 1))
    } else if (incDec === 'inc') {
      setPage((prev) => Math.min(prev + 1, totalPages))
    }
  }
  const handleshowRecord = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = event.target.value

    setRecordLength(Number(newValue))
    fetchFilteredHistory(Number(newValue))
    console.log('newValue', newValue)
  }

  const fetchFilteredHistory = (limit: number) => {
    const baseURL = `attendence/history/${idd}?fromDate=${fromDate}&toDate=${toDate}&limit=${limit}&page=${page}`

    let url
    switch (filter) {
      case 'less_than_9_hours':
        url = `${baseURL}&less_than_9_hours=true`
        break
      case 'all':
        url = baseURL
        break
      default:
        url = `${baseURL}&status=${filter}`
        break
    }

    fetchHistory(url)
  }

  return (
    <div>
      {header && (
        <h3 className='bg-black px-3 py-1 font-primary text-xl font-semibold text-white dark-theme:bg-white/95 dark-theme:text-black'>
          Check in Check out History
        </h3>
      )}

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
            </select>
            <div className='flex items-center space-x-1 sm:space-x-2'>
              <div>
                <DatePick
                  handleChange={(e: any) => setFromDate(formatedDate(e))}
                  label=''
                  placeholder='From Date'
                  selectedDate={fromDate || ''}
                  name='fromDate'
                />
              </div>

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
          <div className='flex max-w-24 items-center gap-3'>
            {/*  */}
            <Input
              type='text'
              name='recordLength'
              placeholder='Limit'
              onChange={handleshowRecord}
              value={recordLength}
              id='name'
            />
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
      <div className='mt-5 flex justify-center gap-2 text-white'>
        <Button
          icon={'chevron-left'}
          size='xs'
          shadow='md'
          variant='flat'
          rounded='md'
          onClick={() => handlePageIncDec('dec')}
          // onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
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
          onClick={() => handlePageIncDec('inc')}
          // onClick={() => setPage((prev) => Math.min(prev + 1, totalPages))}
          disabled={page === totalPages}
        />
      </div>
    </div>
  )
}
