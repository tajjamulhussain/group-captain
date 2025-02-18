import { useEffect } from 'react'
import { useAuth } from '@src/hooks'
import { useLeave } from '@src/hooks/useLeave'
import { Table, TableHead, TableRow } from '@src/components/ui/table'

export const LeaveTable = () => {
  const { user } = useAuth()
  const { fetchAllLeaveRecord, leaveHistory } = useLeave()

  const leaveApprovalRole = user?.roles.find((rol) => rol.name === 'admin' || rol.name === 'team' || rol.name === 'manager')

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
    'First Name': '',
    'Leave Type': '',
    'Start Date': '',
    'End Date': '',
    'Days Requested': 0,
    Status: '',
    Reason: '',
    'Status Button': '',
  }
  const employeeUserFilteredData = leaveHistory?.map(
    ({ id, user, leave_type, start_date, end_date, days_requested, status, reason, status_button }) => {
      return {
        id,
        employeeId: user?.employee_id,
        firstName: user?.first_name,
        leave_type,
        start_date,
        end_date,
        days_requested,
        status,
        reason,
        status_button,
      }
    },
  )
  console.log('employee ', employeeUserFilteredData)
  const filteredData = employeeUserFilteredData.filter((request) => request.status === 'pending')
  return (
    <>
      <Table>
        <TableHead data={tableHeadData} />
        <TableRow handleLeavesData={handleLeavesData} data={filteredData} idColumn={false} searchQuery={''}></TableRow>
      </Table>
      {filteredData.length === 0 ?
        <h6 className='text-center text-sm font-bold'> Empty </h6>
      : ''}
    </>
  )
}
