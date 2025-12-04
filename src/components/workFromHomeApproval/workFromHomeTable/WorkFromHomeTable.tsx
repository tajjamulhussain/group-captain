import { useEffect } from 'react'
import { useAuth } from '@src/hooks'
import { useWorkFromHome } from '@src/hooks/useWorkFromHome'
import { dateFormat } from '@src/components/functions/functions'
import { Table, TableHead, TableRow } from '@src/components/ui/table'

export const WorkFromHomeTable = () => {
  const { user } = useAuth()
  const { fetchAllRecord, wfhHistory } = useWorkFromHome()

  const wfhApprovalRole = user?.roles.find(
    (rol) => rol.name === 'admin' || rol.name === 'team' || rol.name === 'manager' || rol.name === 'hr',
  )

  useEffect(() => {
    wfhApprovalRole && fetchAllRecord(`work-from-home/history`)
  }, [])

  const handleWfhData = () => {
    wfhApprovalRole ? fetchAllRecord(`work-from-home/history`) : fetchAllRecord(`work-from-home/my-work-from-home`)
  }

  useEffect(() => {
    handleWfhData()
  }, [user])

  const tableHeadData: any = {
    'Employee Id': 0,
    'First Name': '',
    'Start Date': '',
    'End Date': '',
    'Days Requested': 0,
    Status: '',
    Reason: '',
    Equipment: '',
    'Created At': '',
    File: '',
    'Status Button': '',
  }

  const employeeUserFilteredData = wfhHistory?.map(
    ({ user_id, id, user, start_date, equipment, end_date, days_requested, status, reason, created_at, file, status_button }) => {
      return {
        id,
        user_id,
        employeeId: user?.employee_id,
        firstName: user?.first_name + ' ' + user?.last_name,
        start_date: dateFormat(start_date),
        end_date: dateFormat(end_date),
        days_requested,
        Status: status, // Changed to uppercase to match table header
        reason,
        equipment: equipment ? 'True' : 'False',
        created_at: dateFormat(created_at),
        file,
        status_button,
      }
    },
  )

  const filteredData = employeeUserFilteredData?.filter((request) => request.Status === 'pending') || []

  return (
    <div className='space-y-4'>
      {filteredData && filteredData.length > 0 ? (
        <div className='overflow-hidden rounded-2xl border border-slate-200/70 bg-white shadow-sm'>
          <Table>
            <TableHead data={tableHeadData} />
            <TableRow handleLeavesData={handleWfhData} data={filteredData} idColumn={false} maxwidth searchQuery={''}></TableRow>
          </Table>
        </div>
      ) : (
        <div className='rounded-2xl border border-slate-200/70 bg-slate-50/50 px-6 py-12 text-center'>
          <p className='text-sm font-medium text-slate-500'>No pending WFH requests</p>
          <p className='mt-1 text-xs text-slate-400'>All work from home requests have been processed.</p>
        </div>
      )}
    </div>
  )
}
