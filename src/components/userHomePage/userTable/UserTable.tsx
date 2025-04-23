import { useEffect, useState } from 'react'
import { useAuth } from '@src/hooks'
import { useCheckin } from '@src/hooks/useCheckin'
import { Button } from '@src/components/ui/button'
import { Table, TableHead, TableRow } from '@src/components/ui/table'
import { tableHeadData } from '@src/components/userHomePage/userTable/data'

export const UserTable = () => {
  const { history, fetchHistory, pagination } = useCheckin()
  const { user } = useAuth()
  const initialPage = parseInt(new URLSearchParams(window.location.search).get('page') || '1', 10)
  const [page, setPage] = useState(initialPage)

  const queryParams = new URLSearchParams(window.location.search)
  const id = queryParams.get('id')
  const idd = id ? id : user?.id

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    params.set('page', page.toString())
    const newUrl = `${window.location.pathname}?${params.toString()}`
    window.history.pushState({}, '', newUrl)
  }, [page])

  // Calculate total pages

  useEffect(() => {
    fetchHistory(`attendence/history/${idd}?page=${page}`)
  }, [id, page])

  const attendanceHistory = history?.attendanceHistory ?? []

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
      const date = dateTime ? dateTime.toISOString().split('T')[0] : ''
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

      // const timeStringToMinutes = (time: string): number => {
      //   const [hours, minutes] = time.split(':').map(Number)
      //   return hours * 60 + minutes
      // }

      let totalWorkedTime: string | null = DEFAULT_VALUE

      if (workedTime !== DEFAULT_VALUE) {
        totalWorkedTime = workedTime
      }

      // if (workedTime !== DEFAULT_VALUE) {
      //   const workedMinutes = timeStringToMinutes(workedTime)
      //   let totalMinutes = workedMinutes

      //   if (breakTime !== DEFAULT_VALUE) {
      //     const breakMinutes = timeStringToMinutes(breakTime)
      //     totalMinutes = workedMinutes - breakMinutes
      //   }

      //   const totalHrs = Math.floor(totalMinutes / 60)
      //   const totalMins = totalMinutes % 60

      //   totalWorkedTime = `${String(totalHrs).padStart(2, '0')}:${String(totalMins).padStart(2, '0')}`
      // }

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

  const getVisiblePages = (current: number, total: number) => {
    if (total <= 3) return [...Array(total)].map((_, i) => i + 1)

    if (current <= 2) return [1, 2, 3]
    if (current >= total - 1) return [total - 2, total - 1, total]

    return [current - 1, current, current + 1]
  }

  const visiblePages = getVisiblePages(page, totalPages)

  return (
    <div>
      <h3 className='bg-black px-3 py-1 font-primary text-base font-semibold text-white dark-theme:bg-white/95 dark-theme:text-black'>
        Check in Check out History
      </h3>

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

        {visiblePages.map((pageNum) => (
          <Button
            key={pageNum}
            onClick={() => setPage(pageNum)}
            className={`rounded px-3 py-1 ${page === pageNum ? 'bg-foreground text-background' : ''} border-none transition`}
            size='xs'
            shadow='md'
            variant='flat'
            rounded='full'
          >
            {pageNum}
          </Button>
        ))}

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
