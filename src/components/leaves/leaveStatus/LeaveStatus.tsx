import { useEffect } from 'react'
import { useLeave } from '@src/hooks/useLeave'
import { dateFormat } from '@src/components/functions/functions'
import { Table, TableHead, TableRow } from '@src/components/ui/table'

export const LeaveStatus = () => {
  const { fetchAllLeaveRecord, myLeaves } = useLeave()

  useEffect(() => {
    fetchAllLeaveRecord(`leaves/my-leaves`)
  }, [])

  const tableHeadData: any = {
    // id: '',
    'Leave Type': '',
    // 'Leave Duration': '',
    'Start Date': '',
    'End Date': '',
    'No of Days': 0,
    Status: '',
    Reason: '',
    Remarks: '',
  }

  const employeeUserFilteredData =
    myLeaves &&
    myLeaves.map(
      ({ id, leave_type, start_date, end_date, approved_by, rejected_by, days_requested, status, reason, leave_duration }) => {
        let remarks = ''
        if (approved_by) remarks += `${approved_by.first_name} ${approved_by.last_name}`
        if (rejected_by) remarks += `${rejected_by.first_name} ${rejected_by.last_name}`
        return {
          id,
          leave_type,
          // leave_duration: leave_duration === 0.5 ? 'Half Day' : '',
          start_date: dateFormat(start_date),
          end_date: dateFormat(end_date),
          days_requested: leave_duration === 0.5 ? '0.5' : days_requested,
          status,
          reason,
          remarks: remarks.trim(),
        }
      },
    )

  const sortedData = employeeUserFilteredData?.sort((a, b) => Number(b.id) - Number(a.id))

  return (
    <div className='space-y-3 px-2 md:px-0'>
      <h1 className='text-center font-primary text-lg font-bold'> Leaves Status </h1>
      <Table>
        <TableHead data={tableHeadData} />
        <TableRow data={sortedData} searchQuery={''}></TableRow>
      </Table>
    </div>
  )
}
