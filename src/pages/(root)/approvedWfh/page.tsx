import { useEffect, useState } from 'react'
import { useWorkFromHome } from '@src/hooks/useWorkFromHome'
import { Button } from '@src/components/ui/button'
import { Table, TableHead, TableRow } from '@src/components/ui/table'

const tableHeadData: any = {
  'Employee Id': 0,
  'Employee Name': '',
  'Start Date': '',
  'End Date': '',
  'Days Requested': '',
  Status: '',
  Reason: '',
  Equipment: '',
  'Created At': '',
  Remarks: '',
}

const page = () => {
  const { fetchAllRecord, wfhHistory, pagination } = useWorkFromHome()
  const [page, setPage] = useState(1)

  useEffect(() => {
    fetchAllRecord(`/work-from-home/all-approved-work-from-home-history?page=${page}`)
  }, [page])

  const wfhData =
    wfhHistory?.map(
      ({ created_at, days_requested, start_date, end_date, equipment, reason, approved_by, rejected_by, status, user }) => {
        const formatDate = (dateStr: string) => {
          const date = new Date(dateStr)
          // Format: Sat, Aug 30, 2025
          const weekday = date.toLocaleDateString('en-US', { weekday: 'short' })
          const month = date.toLocaleDateString('en-US', { month: 'short' })
          const day = date.getDate()
          const year = date.getFullYear()
          return `${weekday}, ${month} ${day}, ${year}`
        }
        const getUserDisplay = (userObj: any) => {
          if (!userObj) return '—'
          if (userObj.first_name || userObj.last_name) return `${userObj.first_name ?? ''} ${userObj.last_name ?? ''}`.trim()
          return userObj.email ?? '—'
        }
        const remarks =
          approved_by !== null ? getUserDisplay(approved_by)
          : rejected_by !== null ? getUserDisplay(rejected_by)
          : '—'
        return {
          id: user.id,
          'Employee Id': user.employeeId,
          'Employee Name': `${user?.firstName ?? ''} ${user?.lastName ?? ''}`,
          'Start Date': formatDate(start_date),
          'End Date': formatDate(end_date),
          'Days Requested\t': days_requested ?? days_requested,
          Status: status,
          Reason: reason,
          Equipment: equipment ? 'True' : 'False',
          'Created At': formatDate(created_at),
          Remarks: remarks,
        }
      },
    ) ?? []

  const totalPages = pagination?.last_page ?? 1
  const currentPage = pagination?.current_page ?? 1

  return (
    <div>
      <h1 className='mb-2 text-center text-lg font-bold'>Approved WFH History</h1>
      <Table>
        <TableHead data={tableHeadData} />
        <TableRow data={wfhData} searchQuery={''} rowClickNavigatePath={''} />
      </Table>

      <div className='mt-4 flex justify-center gap-2 text-white'>
        <Button
          icon={'chevron-left'}
          size='xs'
          shadow='md'
          variant='flat'
          rounded='md'
          onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
          disabled={currentPage === 1}
        />

        <Button
          className='cursor-default rounded border-none bg-foreground px-3 py-1 text-background transition'
          size='xs'
          shadow='md'
          variant='flat'
          rounded='full'
        >
          {currentPage}
        </Button>

        <Button
          icon={'chevron-right'}
          size='xs'
          shadow='md'
          variant='flat'
          rounded='md'
          onClick={() => setPage((prev) => Math.min(prev + 1, totalPages))}
          disabled={currentPage === totalPages}
        />
      </div>
    </div>
  )
}

export default page
