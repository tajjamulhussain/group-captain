import { useEffect } from 'react'
import { useCheckin } from '@src/hooks/useCheckin'
import { tableHeadData } from '@src/pages/(root)/users/data'
import { Table } from '@src/components/ui/table/Table'
import { TableHead } from '@src/components/ui/table/TableHead'
import { TableRow } from '@src/components/ui/table/TableRow'

const PermanentUsersPage = () => {
  const { fetchAllRecord, allUsers } = useCheckin()

  useEffect(() => {
    fetchAllRecord && fetchAllRecord('/users')
  }, [])

  const permanentUsers = allUsers?.filter((user: any) => user.employee_status === 'Permanent') || []

  // Map users to table row format (matching ActiveInActiveUsers logic)
  const toLocalTime = (iso: string) => {
    if (!iso) return '-'
    const d = new Date(iso)
    return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  }

  const onlyDate = (iso: string) => {
    if (!iso) return ''
    const d = new Date(iso)
    return d.toLocaleDateString()
  }

  const tableData = permanentUsers.map((employee: any) => ({
    id: employee.id, // for navigation
    'Employee Id': employee.employee_id,
    'First Name': employee.first_name,
    'Last Name': employee.last_name,
    Checkin: toLocalTime(employee.check_in_time),
    Checkout: toLocalTime(employee.check_out_time),
    Email: employee.email,
    Designation: employee.designation,
    Department: employee.department?.name || '',
    'Team Name': employee.teams?.name || '',
    'Joining Date': onlyDate(employee.joining_date),
    'Last Date': onlyDate(employee.last_date) || '',
    'Employee Status': employee.employee_status,
    'Enable Check In': employee.is_check_in_enabled ? 'Yes' : 'No',
    'Disable IP': employee.disable_ip_restriction ? 'Yes' : 'No',
  }))

  return (
    <div className='p-6'>
      <h1 className='mb-4 text-2xl font-bold'>Permanent Employees</h1>
      <div className='rounded bg-white p-4 shadow'>
        <Table>
          <TableHead data={tableHeadData} />
          <TableRow data={tableData} searchQuery={''} />
        </Table>
      </div>
    </div>
  )
}

export default PermanentUsersPage
