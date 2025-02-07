import { useEffect } from 'react'
import { useAuth } from '@src/hooks'
import { useLeave } from '@src/hooks/useLeave'
import { Table, TableHead, TableRow } from '@src/components/ui/table'

export const LeaveTable = () => {
  const { user } = useAuth()
  console.log('user', user)
  const { fetchAllLeaveRecord, leaveHistory } = useLeave()

  const adminRole = user?.roles.find((rol) => rol.name === 'admin')
  // const teamLead = user?.roles.find((rol) => rol.name === 'team_lead')
  // const employeeRole = user?.roles.find((rol) => rol.name === 'employee')

  useEffect(() => {
    adminRole && fetchAllLeaveRecord(`leaves/history`)
    // teamLead && fetchAllLeaveRecord(`leaves/history `)
    // fetchAllResults('/team-leads/all-team-leads')
  }, [])

  const handleLeavesData = () => {
    adminRole ? fetchAllLeaveRecord(`leaves/history`) : fetchAllLeaveRecord(`leaves/my-leaves`)
  }

  useEffect(() => {
    handleLeavesData()
  }, [user])

  const tableHeadData: any = {
    No: '',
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
    ({ user, leave_type, start_date, end_date, days_requested, status, reason, status_button, id }) => {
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
