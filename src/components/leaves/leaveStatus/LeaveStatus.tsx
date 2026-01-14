import { useEffect } from 'react'
import { useLeave } from '@src/hooks/useLeave'
import { dateFormat } from '@src/components/functions/functions'
import { Table, TableHead, TableRow } from '@src/components/ui/table'

export const LeaveStatus = () => {
  const { fetchAllLeaveRecord, myLeaves } = useLeave()

  useEffect(() => {
    fetchAllLeaveRecord(`leaves/my-leaves`)
  }, [])

  const tableHeadData: any = {
    // id: '',
    'Leave Type': '',
    // 'Leave Duration': '',
    'Start Date': '',
    'End Date': '',
    'No of Days': 0,
    Status: '',
    Reason: '',
    Remarks: '',
  }

  const employeeUserFilteredData =
    myLeaves &&
    myLeaves.map(
      ({ id, leave_type, start_date, end_date, approved_by, rejected_by, days_requested, status, reason, leave_duration }) => {
        let remarks = ''
        if (approved_by) remarks += `${approved_by.first_name} ${approved_by.last_name}`
        if (rejected_by) remarks += `${rejected_by.first_name} ${rejected_by.last_name}`
        return {
          id,
          leave_type,
          // leave_duration: leave_duration === 0.5 ? 'Half Day' : '',
          start_date: dateFormat(start_date),
          end_date: dateFormat(end_date),
          days_requested: 
            leave_duration === 0.5 ? 'First Half (0.5)' : 
            leave_duration === 0.25 ? 'Second Half (0.5)' : 
            days_requested,
          Status: status, // Changed to uppercase to match table header
          reason,
          remarks: remarks.trim(),
        }
      },
    )

  const sortedData = employeeUserFilteredData?.sort((a, b) => Number(b.id) - Number(a.id))

  return (
    <div className='space-y-4'>
      {sortedData && sortedData.length > 0 ? (
        <div className='overflow-hidden rounded-2xl border border-slate-200/70 bg-white shadow-sm'>
          <Table>
            <TableHead data={tableHeadData} />
            <TableRow data={sortedData} searchQuery={''}></TableRow>
          </Table>
        </div>
      ) : (
        <div className='rounded-2xl border border-slate-200/70 bg-slate-50/50 px-6 py-12 text-center'>
          <p className='text-sm font-medium text-slate-500'>No leave records found</p>
          <p className='mt-1 text-xs text-slate-400'>Your leave history will appear here once you apply for leaves.</p>
        </div>
      )}
    </div>
  )
}
