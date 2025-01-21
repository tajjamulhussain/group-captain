import { useEffect } from 'react'
import { useAuth } from '@src/hooks'
import { useCheckin } from '@src/hooks/useCheckin'
import { LeaveForm } from '@src/components/leave/leaveForm/LeaveForm'
import { LeaveStatus } from '@src/components/leave/leaveStatus/LeaveStatus'
import { Table, TableHead, TableRow } from '@src/components/ui/table'

const page = () => {
  const { authenticatedUser } = useAuth()

  const { fetchAllRecord, leaveData } = useCheckin()
  const handleLeavesData = () => {
    authenticatedUser.role === 'admin' ? fetchAllRecord(`leaves/history`)
    : authenticatedUser.role === 'employee' ? fetchAllRecord(`leaves/my-leaves`)
    : console.log('leave api not working')
  }

  useEffect(() => {
    handleLeavesData()

    console.log(leaveData, 'object>>>>>>>>>>>>>')
  }, [authenticatedUser])

  const tableHeadData: any = {
    // id: 0,
    // 'user-Id': 0,
    'Employee id': 0,
    'First name': '',
    'Leave type': '',
    'Start date': '',
    'End date': '',
    'Days requested': 0,
    Status: '',
    Reason: '',
    'Status button': '',
  }
  const employeeUserFilteredData = leaveData?.map(
    ({ id, user, leaveType, startDate, endDate, daysRequested, status, reason, statusButton }) => {
      return {
        id,
        // userId,
        employeeId: user?.employeeId,
        firstName: user?.firstName,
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
  const filteredData = employeeUserFilteredData.filter((request) => request.status === 'pending')
  return (
    <>
      {authenticatedUser.role === 'admin' && (
        <>
          <Table>
            <TableHead data={tableHeadData} />
            <TableRow handleLeavesData={handleLeavesData} data={filteredData} searchQuery={''}></TableRow>
          </Table>
          {filteredData.length === 0 ?
            <h6 className='text-center text-sm font-bold'> Empty</h6>
          : ''}
        </>
      )}
      {authenticatedUser.role === 'employee' && (
        <div className='space-y-5'>
          <div className='space-y-4'>
            <h1 className='text-center font-primary text-lg font-bold'> Apply Leave </h1>
            <LeaveForm handleLeavesData={handleLeavesData} />
          </div>
          <div className='space-y-3'>
            <LeaveStatus />
            {leaveData.length === 0 ?
              <h6 className='text-center text-sm font-bold'> Empty</h6>
            : ''}
          </div>
        </div>
      )}
    </>
  )
}

export default page
