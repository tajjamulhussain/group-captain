import { useEffect } from 'react'
import { useCheckin } from '@src/hooks/useCheckin'
import { useMsi } from '@src/hooks/useMsi'
import { Table, TableHead, TableRow } from '@src/components/ui/table'

export const MsiTable = () => {
  const { fetchAllMsiRecord } = useMsi()
  const { fetchAllRecord, allUsers } = useCheckin()

  useEffect(() => {
    fetchAllMsiRecord('/equipments')
    fetchAllRecord(`/users`)
  }, [])

  const allUsersHeadData: any = {
    'Employee Id': undefined,
    'First Name': '',
    'Last Name': '',
    Phone: '',
    Email: '',
    Designation: '',
    Department: { id: null, name: '' },
    'Cnic Number': '',
    'Employee Status': '',
  }

  const employeeUserFilteredData = allUsers?.map((employee: any) => ({
    idd: employee?.id,
    employeeId: employee.employee_id,
    firstName: employee.first_name,
    lastName: employee.last_name,
    phone: employee.phone,
    email: employee.email,
    designation: employee.designation,
    department: employee.department?.name || employee.department?.[0]?.name,
    cnicNumber: employee.cnic_number,
    employeeStatus: employee.employee_status,
  }))

  return (
    <>
      <Table>
        <TableHead data={allUsersHeadData} />
        <TableRow data={employeeUserFilteredData} searchQuery={''} idColumn={false}></TableRow>
      </Table>
    </>
  )
}
