import { useEffect, useMemo, useState } from 'react'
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

  // Calculate stats for approved WFH requests
  const wfhStats = useMemo(() => {
    // Use pagination.total if available, otherwise fallback to array length
    const total = pagination?.total || wfhHistory?.length || 0
    // Handle both camelCase and snake_case pagination properties
    const currentPage = pagination?.current_page || pagination?.currentPage || 1
    const totalPages = pagination?.last_page || pagination?.lastPage || 1
    return {
      total,
      currentPage,
      totalPages,
    }
  }, [wfhHistory, pagination])

  const wfhData =
    wfhHistory?.map(
      ({ created_at, days_requested, start_date, end_date, equipment, reason, approved_by, rejected_by, status, user }) => {
        const formatDate = (dateStr: string) => {
          const date = new Date(dateStr)
          const weekday = date.toLocaleDateString('en-US', { weekday: 'long' })
          const day = date.getDate()
          const month = date.toLocaleDateString('en-US', { month: 'long' })
          const year = date.getFullYear()
          return `${weekday} ${day}, ${month} ${year}`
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
          id: user?.id,
          'Employee Id': user?.employeeId,
          'Employee Name': `${user?.firstName ?? ''} ${user?.lastName ?? ''}`,
          'Start Date': formatDate(start_date),
          'End Date': formatDate(end_date),
          'Days Requested': days_requested ?? days_requested,
          Status: status,
          Reason: reason,
          Equipment: equipment ? 'True' : 'False',
          'Created At': formatDate(created_at),
          Remarks: remarks,
        }
      },
    ) ?? []

  return (
    <div className='min-h-screen bg-slate-100'>
      <div className='mx-auto flex max-w-7xl flex-col gap-8 px-4 pb-16 pt-10 sm:px-6 lg:px-8'>
        {/* Header Section with Stats */}
        <section className='overflow-hidden rounded-3xl border border-slate-200/60 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8 shadow-xl shadow-slate-900/20 sm:p-10'>
          <div className='flex flex-col gap-6 text-white lg:flex-row lg:items-center lg:justify-between'>
            <div className='space-y-3'>
              <p className='text-xs font-semibold uppercase tracking-[0.4em] text-slate-200/80'>Work From Home</p>
              <h1 className='text-3xl font-semibold sm:text-4xl'>Approved WFH History</h1>
              <p className='max-w-2xl text-sm text-slate-100/80'>
                View all approved work from home requests across your organization. Track WFH approvals and manage team WFH records.
              </p>
            </div>
            <div className='flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6'>
              <div className='flex min-w-[160px] flex-col items-center rounded-2xl border border-white/10 bg-white/10 px-6 py-5 text-center backdrop-blur'>
                <p className='text-[11px] font-semibold uppercase tracking-[0.35em] text-slate-200/70'>Total Approved</p>
                <p className='mt-2 text-3xl font-semibold tracking-tight text-emerald-200'>{wfhStats.total.toString().padStart(2, '0')}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Approved WFH Table Section */}
        <section className='rounded-3xl border border-slate-200/70 bg-white/85 px-6 py-6 shadow-sm backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-lg sm:px-8 sm:py-8'>
          <div className='mb-6'>
            <p className='text-xs font-semibold uppercase tracking-[0.3em] text-slate-500'>Approved Records</p>
            <h2 className='mt-1 text-2xl font-semibold text-slate-900'>All Approved WFH Requests</h2>
          </div>

          {wfhData && wfhData.length > 0 ? (
            <>
              <div className='overflow-hidden rounded-2xl border border-slate-200/70 bg-white shadow-sm'>
                <Table>
                  <TableHead data={tableHeadData} />
                  <TableRow data={wfhData} searchQuery={''} rowClickNavigatePath={''} />
                </Table>
              </div>

              {/* Pagination */}
              {wfhStats.totalPages > 1 && (
                <div className='mt-6 flex justify-center gap-2 text-white'>
                  <Button
                    icon={'chevron-left'}
                    size='xs'
                    shadow='md'
                    variant='flat'
                    rounded='md'
                    onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
                    disabled={wfhStats.currentPage === 1}
                  />

                  <Button
                    className='cursor-default rounded border-none bg-foreground px-3 py-1 text-background transition'
                    size='xs'
                    shadow='md'
                    variant='flat'
                    rounded='full'
                  >
                    {pagination?.current_page || pagination?.currentPage || wfhStats.currentPage}
                  </Button>

                  <Button
                    icon={'chevron-right'}
                    size='xs'
                    shadow='md'
                    variant='flat'
                    rounded='md'
                    onClick={() => setPage((prev) => Math.min(prev + 1, wfhStats.totalPages))}
                    disabled={wfhStats.currentPage === wfhStats.totalPages}
                  />
                </div>
              )}
            </>
          ) : (
            <div className='rounded-2xl border border-slate-200/70 bg-slate-50/50 px-6 py-12 text-center'>
              <p className='text-sm font-medium text-slate-500'>No approved WFH records found</p>
              <p className='mt-1 text-xs text-slate-400'>Approved WFH requests will appear here once requests are approved.</p>
            </div>
          )}
        </section>
      </div>
    </div>
  )
}

export default page
