import { useEffect } from 'react'
import { useCheckin } from '@src/hooks/useCheckin'
import { useLeave } from '@src/hooks/useLeave'
import { Card } from '@src/components/card/Card'

export const Header = () => {
  const { allUsers } = useCheckin()
  const { fetchAllLeaveRecord, leaveHistory } = useLeave()

  useEffect(() => {
    fetchAllLeaveRecord(`leaves/history`)
  }, [])
  console.log('leave history', leaveHistory)
  const approvedRecount = Array.isArray(allUsers) ? leaveHistory.filter((user) => user?.status === 'approved').length : 0

  const activeEmployees = allUsers.filter(
    (user) =>
      Array.isArray(user.roles) &&
      user.roles.every((role) => role.name !== 'admin') &&
      (user.employee_status === 'Active' || user.employee_status === 'Active'),
  ).length

  const InActiveEmployees = allUsers.filter(
    (user) =>
      Array.isArray(user.roles) &&
      user.roles.every((role) => role.name !== 'admin') &&
      (user.employee_status === 'Inactive' || user.employee_status === 'InActive' || user.employee_status === 'inactive'),
  ).length

  const totalEmployees = InActiveEmployees + activeEmployees

  const currentMonth = new Date().getMonth()
  const currentYear = new Date().getFullYear()

  const newEmployeesThisMonth = allUsers.filter((employee) => {
    if (!employee.joining_date) {
      return false
    }

    const date = new Date(employee.joining_date)
    return date.getMonth() === currentMonth && date.getFullYear() === currentYear
  })

  return (
    <div className='grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4'>
      <Card
        No={totalEmployees.toLocaleString()}
        heading='Total Employees'
        active={true}
        header1='Active'
        header2='Inactive'
        activeEmployees={activeEmployees}
        InActiveEmployees={InActiveEmployees}
      />
      <Card No={approvedRecount} heading='Number of Leave' />
      <Card No={newEmployeesThisMonth.length} heading='New Employees' />
      <Card No='80%' heading='Happiness Rate' />
    </div>
  )
}
// const totalEmployees =
//   Array.isArray(allUsers) ? allUsers.filter((user) => user.roles.some((role) => role.name === 'employee')).length : 0
// const InActiveEmployees =
//   Array.isArray(allUsers) ?
//     allUsers.filter((user) => user.roles.some((role) => role.name === 'employee') && user.employeeStatus === 'inactive').length
//   : 0
//
