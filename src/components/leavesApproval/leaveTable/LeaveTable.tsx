import { useEffect } from 'react'
import { useAuth } from '@src/hooks'
import { useLeave } from '@src/hooks/useLeave'
import { formatDate } from '@src/components/functions/functions'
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
        start_date,
        end_date,
        days_requested: leave_duration === 0.5 ? '0.5' : days_requested,
        // leave_duration,
        status,
        reason,
        created_at: formatDate(created_at),
        status_button,
      }
    },
  )
  console.log('first', employeeUserFilteredData)
  const filteredData = employeeUserFilteredData.filter((request) => request.status === 'pending')
  return (
    <div className='px-2 md:px-0'>
      <Table>
        <TableHead data={tableHeadData} />
        <TableRow handleLeavesData={handleLeavesData} data={filteredData} idColumn={false} searchQuery={''}></TableRow>
      </Table>

      {filteredData.length === 0 ?
        <h6 className='text-center text-sm font-bold'> Empty </h6>
      : ''}
    </div>
  )
}
