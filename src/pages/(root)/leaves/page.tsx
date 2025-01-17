import { useEffect } from 'react'
import { useAuth } from '@src/hooks'
import { useCheckin } from '@src/hooks/useCheckin'
import { LeaveCards } from '@src/components/leave/leaveCards/LeaveCards'
import { LeaveForm } from '@src/components/leave/leaveForm/LeaveForm'
import { Table, TableHead, TableRow } from '@src/components/ui/table'

const page = () => {
  const { authenticatedUser } = useAuth()
  const { fetchAllRecord, allUsers, userData } = useCheckin()
  useEffect(() => {
    fetchAllRecord('leaves/history')
  }, [userData])

  const tableHeadData: any = {
    // id: 0,
    'user-Id': 0,
    'leave-Type': '',
    'start-Date': '',
    'end-Date': '',
    'days-Requested': 0,
    status: '',
    reason: '',
    'status-Button': '',
  }
  const employeeUserFilteredData = allUsers?.map(
    ({ id, userId, leaveType, startDate, endDate, daysRequested, status, reason, statusButton }) => {
      return {
        id,
        userId,
        leaveType,
        startDate,
        endDate,
        daysRequested,
        status,
        reason,
        statusButton,
      }
    },
  )

  return (
    <>
      {authenticatedUser.role === 'admin' && (
        <Table>
          <TableHead data={tableHeadData} />
          <TableRow data={employeeUserFilteredData} searchQuery={''}></TableRow>
        </Table>
      )}
      {authenticatedUser.role === 'employee' && (
        <div className='space-y-5'>
          <LeaveCards />
          <LeaveForm />
        </div>
      )}
    </>
  )
}

export default page
