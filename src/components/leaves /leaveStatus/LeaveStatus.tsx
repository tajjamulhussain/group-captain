import { useEffect } from 'react';
import { useLeave } from '@src/hooks/useLeave';
import { Table, TableHead, TableRow } from '@src/components/ui/table';


export const LeaveStatus = () => {
  const { fetchAllLeaveRecord, myLeaves } = useLeave()

  useEffect(() => {
    fetchAllLeaveRecord(`leaves/my-leaves`)
  }, [])

  const tableHeadData: any = {
    // id: '',
    'Leave Type': '',
    'Start Date': '',
    'End Date': '',
    'No of Days': 0,
    'Approved By': '',
    'Rejected By': '',
    Status: '',
    Reason: '',
  }

  const employeeUserFilteredData =
    myLeaves &&
    myLeaves.map(({ id, leave_type, start_date, end_date, approved_by, rejected_by, days_requested, status, reason }) => {
      return {
        id,
        leave_type,
        start_date,
        end_date,
        days_requested,
        approved_by: approved_by ? `${approved_by.first_name} ${approved_by.last_name}` : '-',
        rejected_by: rejected_by ? `${rejected_by.first_name} ${rejected_by.last_name}` : '-',
        status,
        reason,
      }
    })


  const sortedData = employeeUserFilteredData?.sort((a, b) => Number(b.id) - Number(a.id))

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