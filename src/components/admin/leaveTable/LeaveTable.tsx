import { useEffect } from 'react'
import { determineRole } from '@src/constants/determineRole'
import { useAuth } from '@src/hooks'
import { useLeave } from '@src/hooks/useLeave'
// import { useRolesTeamLead } from '@src/hooks/useRolesTeamLead'
import { Table, TableHead, TableRow } from '@src/components/ui/table'

export const LeaveTable = () => {
  const { authenticatedUser } = useAuth()
  const { fetchAllLeaveRecord, leaveHistory } = useLeave()

  const role = determineRole(authenticatedUser.roles || [])

  useEffect(() => {
    role === 'admin' && fetchAllLeaveRecord(`leaves/history`)
    role === 'team_lead' && fetchAllLeaveRecord(`team-leads/team-lead/leave-requests `)
    // fetchAllResults('/team-leads/all-team-leads')
  }, [])

  const handleLeavesData = () => {
    role === 'admin' ? fetchAllLeaveRecord(`leaves/history`)
    : role === 'team_lead' ? fetchAllLeaveRecord(`team-leads/team-lead/leave-requests`)
    : role === 'employee' ? fetchAllLeaveRecord(`leaves/my-leaves`)
    : console.log('leave api not working')
  }

  useEffect(() => {
    handleLeavesData()
  }, [authenticatedUser])

  const tableHeadData: any = {
    // id: 0,
    // 'user-Id': 0,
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
    ({ user, leaveType, startDate, endDate, daysRequested, status, reason, status_button }) => {
      return {
        employeeId: user?.employee_id,
        firstName: user?.first_name,
        leaveType,
        startDate,
        endDate,
        daysRequested,
        status,
        reason,
        status_button,
      }
    },
  )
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
