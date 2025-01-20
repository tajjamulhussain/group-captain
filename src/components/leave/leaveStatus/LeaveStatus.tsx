import { useCheckin } from '@src/hooks/useCheckin'
import { Table, TableHead, TableRow } from '@src/components/ui/table'

export const LeaveStatus = () => {
  const { leaveData } = useCheckin()

  const tableHeadData: any = {
    // id: 0,
    // 'user-Id': 0,
    // employeeId: 0,
    // firstName: '',
    'leave-Type': '',
    'start-Date': '',
    'end-Date': '',
    'days-Requested': 0,
    status: '',
    reason: '',
    // 'status-Button': '',
  }
  console.log(leaveData, 'leaveData>>>')
  const employeeUserFilteredData = leaveData?.map(({ id, leaveType, startDate, endDate, daysRequested, status, reason }) => {
    return {
      id,
      // userId,
      // employeeId: user?.employeeId,
      // firstName: user?.firstName,
      leaveType,
      startDate,
      endDate,
      daysRequested,
      status,
      reason,
      // statusButton,
    }
  })

  return (
    <div className='space-y-3'>
      <h1 className='text-center font-primary text-lg font-bold'> Leaves Status </h1>
      <Table>
        <TableHead data={tableHeadData} />
        <TableRow data={employeeUserFilteredData} searchQuery={''}></TableRow>
      </Table>
    </div>
  )
}
