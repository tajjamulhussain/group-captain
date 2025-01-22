import { useCheckin } from '@src/hooks/useCheckin'
import { Table, TableHead, TableRow } from '@src/components/ui/table'

export const LeaveStatus = () => {
  const { leaveData } = useCheckin()

  const tableHeadData: any = {
    'Leave Type': '',
    'Start Date': '',
    'End Date': '',
    'No of Days': 0,
    Status: '',
    Reason: '',
  }
  console.log(leaveData, 'leaveData>>>')
  const employeeUserFilteredData = leaveData?.map(({ id, leaveType, startDate, endDate, daysRequested, status, reason }) => {
    return {
      id,
      leaveType,
      startDate,
      endDate,
      daysRequested,
      status,
      reason,
    }
  })
  const sortedData = employeeUserFilteredData.sort((a, b) => Number(b.id) - Number(a.id))

  console.log(employeeUserFilteredData, 'employee filtered data>>>>>>>')
  return (
    <div className='space-y-3'>
      <h1 className='text-center font-primary text-lg font-bold'> Leaves Status </h1>
      <Table>
        <TableHead data={tableHeadData} />
        <TableRow data={sortedData} searchQuery={''}></TableRow>
      </Table>
    </div>
  )
}
