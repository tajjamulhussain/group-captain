import { useEffect, useMemo, useState } from 'react'
import { useLeave } from '@src/hooks/useLeave'
import { Button } from '@src/components/ui/button'
import { Table, TableHead, TableRow } from '@src/components/ui/table'

const tableHeadData: any = {
  'Employee Id': 0,
  'Employee Name': '',
  'Leave Type': '',
  'Start Date': '',
  'End Date': '',
  'No of Days': '',
  Status: '',
  Remarks: '',
}

const page = () => {
  const { fetchAllLeaveRecord, approvedLeaves, pagination } = useLeave()
  const [page, setPage] = useState(1)

  useEffect(() => {
    fetchAllLeaveRecord(`leaves/all-approved-leave-history?page=${page}`)
  }, [page])

  // Calculate stats for approved leaves
  const leaveStats = useMemo(() => {
    const total = approvedLeaves?.length || 0
    return {
      total,
      currentPage: pagination?.current_page || 1,
      totalPages: pagination?.last_page || 1,
    }
  }, [approvedLeaves, pagination])

  const leavesData =
    approvedLeaves?.map(
      ({ leaveType, status, startDate, endDate, leaveDuration, daysRequested, user, approvedBy, rejectedBy }) => {
        const formatDate = (dateStr: string) => {
          const date = new Date(dateStr)
          const weekday = date.toLocaleDateString('en-US', { weekday: 'long' })
          const day = date.getDate()
          const month = date.toLocaleDateString('en-US', { month: 'long' })
          const year = date.getFullYear()
          return `${weekday} ${day}, ${month} ${year}`
        }
        const remarks =
          approvedBy !== null ? approvedBy
          : rejectedBy !== null ? rejectedBy
          : '—'
        return {
          id: user.id,
          'Employee Id': user.employeeId,
          'Employee Name': `${user?.firstName ?? ''} ${user?.lastName ?? ''}`,
          'Leave Type': leaveType,
          'Start Date': formatDate(startDate),
          'End Date': formatDate(endDate),
          'No of Days': 
            leaveDuration === 0.5 ? 'First Half (0.5)' : 
            leaveDuration === 0.25 ? 'Second Half (0.5)' : 
            leaveDuration ?? daysRequested,
          Status: status, // Changed to uppercase to match table header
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
              <p className='text-xs font-semibold uppercase tracking-[0.4em] text-slate-200/80'>Leave Management</p>
              <h1 className='text-3xl font-semibold sm:text-4xl'>Approved Leave History</h1>
              <p className='max-w-2xl text-sm text-slate-100/80'>
                View all approved leave requests across your organization. Track leave approvals and manage team leave records.
              </p>
            </div>
            <div className='flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6'>
              <div className='flex min-w-[160px] flex-col items-center rounded-2xl border border-white/10 bg-white/10 px-6 py-5 text-center backdrop-blur'>
                <p className='text-[11px] font-semibold uppercase tracking-[0.35em] text-slate-200/70'>Total Approved</p>
                <p className='mt-2 text-3xl font-semibold tracking-tight text-emerald-200'>{leaveStats.total.toString().padStart(2, '0')}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Approved Leaves Table Section */}
        <section className='rounded-3xl border border-slate-200/70 bg-white/85 px-6 py-6 shadow-sm backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-lg sm:px-8 sm:py-8'>
          <div className='mb-6'>
            <p className='text-xs font-semibold uppercase tracking-[0.3em] text-slate-500'>Approved Records</p>
            <h2 className='mt-1 text-2xl font-semibold text-slate-900'>All Approved Leaves</h2>
          </div>

          {leavesData && leavesData.length > 0 ? (
            <>
              <div className='overflow-hidden rounded-2xl border border-slate-200/70 bg-white shadow-sm'>
                <Table>
                  <TableHead data={tableHeadData} />
                  <TableRow data={leavesData} searchQuery={''} rowClickNavigatePath={''} />
                </Table>
              </div>

              {/* Pagination */}
              {leaveStats.totalPages > 1 && (
                <div className='mt-6 flex justify-center gap-2'>
                  <Button
                    icon={'chevron-left'}
                    size='xs'
                    shadow='md'
                    variant='flat'
                    rounded='md'
                    onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
                    disabled={leaveStats.currentPage === 1}
                  />

                  <Button
                    className='cursor-default rounded-full border-none bg-slate-900 px-4 py-2 text-white transition'
                    size='xs'
                    shadow='md'
                    variant='flat'
                    rounded='full'
                  >
                    {leaveStats.currentPage} / {leaveStats.totalPages}
                  </Button>

                  <Button
                    icon={'chevron-right'}
                    size='xs'
                    shadow='md'
                    variant='flat'
                    rounded='md'
                    onClick={() => setPage((prev) => Math.min(prev + 1, leaveStats.totalPages))}
                    disabled={leaveStats.currentPage === leaveStats.totalPages}
                  />
                </div>
              )}
            </>
          ) : (
            <div className='rounded-2xl border border-slate-200/70 bg-slate-50/50 px-6 py-12 text-center'>
              <p className='text-sm font-medium text-slate-500'>No approved leave records found</p>
              <p className='mt-1 text-xs text-slate-400'>Approved leaves will appear here once leaves are approved.</p>
            </div>
          )}
        </section>
      </div>
    </div>
  )
}

export default page
