import { useEffect } from 'react'
import { useAuth } from '@src/hooks'
import { useWorkFromHome } from '@src/hooks/useWorkFromHome'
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
  console.log('wfhHistory', wfhHistory)
  const tableHeadData: any = {
    'Employee Id': 0,
    'First Name': '',
    'Start Date': '',
    'End Date': '',
    'Days Requested': 0,
    Status: '',
    Reason: '',
    Equipment: '',
    'Status Button': '',
  }

  const employeeUserFilteredData = wfhHistory?.map(
    ({ user_id, id, user, start_date, equipment, end_date, days_requested, status, reason, status_button }) => {
      return {
        id,
        user_id,
        employeeId: user?.employee_id,
        firstName: user?.first_name,
        start_date,
        end_date,
        days_requested,
        status,
        reason,
        equipment: equipment ? 'True' : 'False',
        status_button,
      }
    },
  )

  const filteredData = employeeUserFilteredData.filter((request) => request.status === 'pending')
  return (
    <div className='px-2 md:px-0'>
      <Table>
        <TableHead data={tableHeadData} />
        <TableRow handleLeavesData={handleWfhData} data={filteredData} idColumn={false} searchQuery={''}></TableRow>
      </Table>
      {filteredData.length === 0 ?
        <h6 className='text-center text-sm font-bold'> Empty </h6>
      : ''}
    </div>
  )
}
