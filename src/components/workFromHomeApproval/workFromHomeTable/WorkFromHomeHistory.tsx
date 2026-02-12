import { useEffect, useState, useMemo } from 'react'
import { useWorkFromHome } from '@src/hooks/useWorkFromHome'
import { dateFormat } from '@src/components/functions/functions'
import { Button } from '@src/components/ui/button'
import { Table, TableHead, TableRow } from '@src/components/ui/table'

export const WorkFromHomeHistory = () => {
  const { fetchSingleUsersRecords, userHistory, pagination } = useWorkFromHome()
  const [page, setPage] = useState(1)
  const queryParams = new URLSearchParams(window.location.search)
  const id = queryParams.get('id')

  useEffect(() => {
    if (id) {
      fetchSingleUsersRecords(`work-from-home/history/${id}?page=${page}`)
    }
  }, [page, id])

  const tableHeadData: any = {
    'Start Date': '',
    'End Date': '',
    'Days Requested': 0,
    Reason: '',
    Status: '',
    'Created At': '',
    Equipment: '',
    Remarks: '',
  }

  const wfhData = useMemo(() => {
    if (!userHistory || userHistory.length === 0) return []
    
    return userHistory.map(
      ({ user_id, id, start_date, end_date, days_requested, status, reason, approved_by, rejected_by, file, created_at, equipment }) => {
        const getUserDisplay = (userObj: any) => {
          if (!userObj) return '—'
          if (userObj.first_name || userObj.last_name) {
            return `${userObj.first_name ?? ''} ${userObj.last_name ?? ''}`.trim()
          }
          return userObj.email ?? '—'
        }

        const remarks =
          approved_by ? getUserDisplay(approved_by)
          : rejected_by ? getUserDisplay(rejected_by)
          : '—'

        return {
          id,
          user_id,
          'Start Date': dateFormat(start_date) || '—',
          'End Date': dateFormat(end_date) || '—',
          'Days Requested': days_requested ?? '—',
          Reason: reason || '—',
          Status: status || '—',
          'Created At': dateFormat(created_at) || '—',
          Equipment: equipment ? 'True' : 'False',
          Remarks: remarks,
        }
      },
    )
  }, [userHistory])

  // Handle both camelCase and snake_case pagination properties
  const currentPage = pagination?.current_page || pagination?.currentPage || 1
  const totalPages = pagination?.last_page || pagination?.lastPage || 1

  return (
    <>
      {wfhData && wfhData.length > 0 ? (
        <>
          <div className='overflow-hidden rounded-2xl border border-slate-200/70 bg-white shadow-sm'>
            <Table>
              <TableHead data={tableHeadData} />
              <TableRow data={wfhData} searchQuery={''} maxwidth></TableRow>
            </Table>
          </div>
          
          {/* Pagination */}
          {totalPages > 1 && (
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
                disabled={currentPage >= totalPages}
              />
            </div>
          )}
        </>
      ) : (
        <div className='rounded-2xl border border-slate-200/70 bg-slate-50/50 px-6 py-12 text-center'>
          <p className='text-sm font-medium text-slate-500'>No WFH requests found</p>
          <p className='mt-1 text-xs text-slate-400'>Work from home requests will appear here once submitted.</p>
        </div>
      )}
    </>
  )
}
