import { useEffect } from 'react'
import { useAuth } from '@src/hooks'
import { useLeave } from '@src/hooks/useLeave'
import { dateFormat } from '@src/components/functions/functions'
import { Table, TableHead, TableRow } from '@src/components/ui/table'

export const LeaveTable = () => {
  const { user } = useAuth()
  const { fetchAllLeaveRecord, leaveHistory } = useLeave()

  const leaveApprovalRole = user?.roles.find(
    (rol) => rol.name === 'admin' || rol.name === 'team' || rol.name === 'manager' || rol.name === 'hr',
  )

  useEffect(() => {
    leaveApprovalRole && fetchAllLeaveRecord(`leaves/history`)
  }, [])

  const handleLeavesData = () => {
    leaveApprovalRole ? fetchAllLeaveRecord(`leaves/history`) : fetchAllLeaveRecord(`leaves/my-leaves`)
  }

  useEffect(() => {
    handleLeavesData()
  }, [user])

  const tableHeadData: any = {
    // id: '',
    'Employee Id': 0,
    Name: '',
    'Leave Type': '',
    'Start Date': '',
    'End Date': '',
    'Days Requested': 0,
    Status: '',
    Reason: '',
    'Created At': '',
    'Status Button': '',
  }

  const employeeUserFilteredData = leaveHistory?.map(
    ({
      user_id,
      id,
      user,
      leave_type,
      start_date,
      end_date,
      days_requested,
      status,
      reason,
      leave_duration,
      created_at,
      status_button,
    }) => {
      return {
        id,
        user_id,
        employeeId: user?.employee_id,
        firstName: user?.first_name + ' ' + user?.last_name,
        leave_type,
        start_date: dateFormat(start_date),
        end_date: dateFormat(end_date),
        days_requested: 
          leave_duration === 0.5 ? 'First Half (0.5)' : 
          leave_duration === 0.25 ? 'Second Half (0.5)' : 
          days_requested,
        // leave_duration,
        status,
        reason,
        created_at: dateFormat(created_at),
        status_button,
      }
    },
  )
  const filteredData = employeeUserFilteredData?.filter((request) => request.status === 'pending') || []

  return (
    <div className='space-y-4'>
      {filteredData && filteredData.length > 0 ? (
        <div className='overflow-hidden rounded-2xl border border-slate-200/70 bg-white shadow-sm'>
          <Table>
            <TableHead data={tableHeadData} />
            <TableRow handleLeavesData={handleLeavesData} data={filteredData} idColumn={false} searchQuery={''}></TableRow>
          </Table>
        </div>
      ) : (
        <div className='rounded-2xl border border-slate-200/70 bg-slate-50/50 px-6 py-12 text-center'>
          <p className='text-sm font-medium text-slate-500'>No pending leave requests</p>
          <p className='mt-1 text-xs text-slate-400'>All leave requests have been processed.</p>
        </div>
      )}
    </div>
  )
}
