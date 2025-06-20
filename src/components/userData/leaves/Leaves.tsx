import { useEffect } from 'react'
import { useLeave } from '@src/hooks/useLeave'
import { dateFormat } from '@src/components/functions/functions'
import { Table, TableHead, TableRow } from '@src/components/ui/table'

type LeavesProps = {
  page: any // Replace with the actual type if more specific
  id: any // Replace with the actual type if more specific
}
export const Leaves: React.FC<LeavesProps> = ({ page, id }) => {
  const { fetchUsersLeaveRecords, userHistory } = useLeave()

  useEffect(() => {
    fetchUsersLeaveRecords(`leaves/history/${id}?page=${page}`)
  }, [page])
  const tableHeadData: any = {
    'Leave Type': '',
    'Start Date': '',
    'End Date': '',
    'No of Days': 0,
    Reason: '',
    Status: '',
    'Created At': '',
    Remarks: '',
  }
  const leavesData =
    userHistory &&
    userHistory?.map(
      ({
        id,
        user_id,
        leave_type,
        start_date,
        end_date,
        approved_by,
        rejected_by,
        days_requested,
        leave_duration,
        status,
        reason,
        created_at,
      }) => {
        let remarks = ''
        if (approved_by) remarks += `${approved_by.first_name} ${approved_by.last_name}`
        if (rejected_by) remarks += `${rejected_by.first_name} ${rejected_by.last_name}`

        return {
          id,
          user_id,
          leave_type,
          start_date: dateFormat(start_date),
          end_date: dateFormat(end_date),
          days_requested: leave_duration === 0.5 ? '0.5' : days_requested,
          reason,
          status,
          created_at: dateFormat(created_at),
          remarks: remarks.trim(),
        }
      },
    )
  return (
    <>
      <Table>
        <TableHead data={tableHeadData} />
        <TableRow data={leavesData} searchQuery={''} rowClickNavigatePath={'/leaves/update-leave'}></TableRow>
      </Table>
    </>
  )
}
