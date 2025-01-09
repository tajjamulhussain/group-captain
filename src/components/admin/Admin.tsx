import { useEffect, useState } from 'react'
import { user } from '@src/contexts/checkinContext/CheckinContextType'
import { useCheckin } from '@src/hooks/useCheckin'
import { Table, TableHead, TableRow } from '@src/components/ui/table'

export const Admin = () => {
  const { fetchAllRecord, allUsers, handleUpdateRecord } = useCheckin()

  const [isChecked, setIsChecked] = useState(false)

  useEffect(() => {
    fetchAllRecord('/users')
  }, [isChecked])

  console.log('all users >>>>', allUsers, '>>>>')
  const handleCheckboxChange = (userId: any, value: any) => {
    console.log('value res', value)
    setIsChecked(value)
    handleUpdateRecord(`/users/${userId}`, { isCheckInEnabled: value })
  }

  const employeesUser = allUsers?.filter((user) => user.role !== 'admin')

  const tableHeadData: user = {
    id: undefined,
    email: '',
    firstName: '',
    lastName: '',
    isCheckInEnabled: false,
  }

  const employeeUserFilteredData = employeesUser.map(({ id, firstName, lastName, email, isCheckInEnabled }) => ({
    id,
    email,
    firstName,
    lastName,
    isCheckInEnabled,
  }))

  console.log(employeeUserFilteredData, 'employee user filtered data')
  return (
    <div className=''>
      <Table>
        <TableHead data={tableHeadData} />
        <TableRow data={employeeUserFilteredData} searchQuery={''} handleCheckboxChange={handleCheckboxChange}></TableRow>
      </Table>
    </div>
  )
}
