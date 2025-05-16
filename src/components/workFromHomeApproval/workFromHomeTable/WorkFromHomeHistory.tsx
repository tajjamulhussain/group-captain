import { useEffect, useState } from 'react'
import { useWorkFromHome } from '@src/hooks/useWorkFromHome'
import { Button } from '@src/components/ui/button'
import { Table, TableHead, TableRow } from '@src/components/ui/table'

export const WorkFromHomeHistory = () => {
  const { fetchSingleUsersRecords, userHistory, pagination } = useWorkFromHome()
  const [page, setPage] = useState(1)
  const queryParams = new URLSearchParams(window.location.search)
  const id = queryParams.get('id')

  useEffect(() => {
    fetchSingleUsersRecords(`work-from-home/history/${id}?page=${page}`)
  }, [page, id])

  const tableHeadData: any = {
    'Start Date': '',
    'End Date': '',
    'Days Requested': 0,
    Reason: '',
    Status: '',
    'Created At': '',
    Remarks: '',
  }

  const wfhData = userHistory?.map(
    ({ user_id, id, start_date, end_date, days_requested, status, reason, approved_by, rejected_by, created_at }) => {
      let remarks = ''
      if (approved_by) remarks += `${approved_by.first_name} ${approved_by.last_name}`
      if (rejected_by) remarks += `${rejected_by.first_name} ${rejected_by.last_name}`
      const formatDate = (dateStr: string) => {
        const date = new Date(dateStr)
        const weekday = date.toLocaleDateString('en-US', { weekday: 'long' })
        const day = date.getDate()
        const month = date.toLocaleDateString('en-US', { month: 'long' })
        const year = date.getFullYear()
        return `${weekday} ${day}, ${month} ${year}`
      }
      return {
        id,
        user_id,
        start_date: formatDate(start_date),
        end_date: formatDate(end_date),
        days_requested,
        reason,
        status,
        created_at: formatDate(created_at),
        remarks: remarks.trim(),
      }
    },
  )

  const totalPages = pagination?.last_page ?? 1

  return (
    <>
      <Table>
        <TableHead data={tableHeadData} />
        <TableRow data={wfhData} searchQuery={''} maxwidth></TableRow>
      </Table>
      {wfhData.length === 0 ?
        <h6 className='text-center text-sm font-bold'> Empty </h6>
      : ''}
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
    </>
  )
}
