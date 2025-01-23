import { useEffect } from 'react'
import { useCheckin } from '@src/hooks/useCheckin'
import { Card } from '@src/components/card/Card'

export const Header = () => {
  const { allUsers, leaveData, fetchAllRecord } = useCheckin()

  useEffect(() => {
    fetchAllRecord(`leaves/history`)
  }, [])

  const totalEmployees = Array.isArray(allUsers) ? allUsers.filter((user) => user?.role === 'employee').length : 0

  const approvedRecount = Array.isArray(allUsers) ? leaveData.filter((user) => user?.status === 'approved').length : 0

  const activeEmployees =
    Array.isArray(allUsers) ?
      allUsers.filter(
        (user) => user?.role === 'employee' && (user.employeeStatus === 'active' || user.employeeStatus === 'Active'),
      ).length
    : 0

  const InActiveEmployees =
    Array.isArray(allUsers) ?
      allUsers.filter((user) => user?.role === 'employee' && user.employeeStatus === 'Inactive').length
    : 0

  const currentMonth = new Date().getMonth()
  const currentYear = new Date().getFullYear()

  // const newEmployeesThisMonth = allUsers.filter((employee) => {
  //   const date = new Date(employee.joiningDate)
  //   return date.getMonth() === currentMonth && date.getFullYear() === currentYear
  // })
  const newEmployeesThisMonth = allUsers.filter((employee) => {
    if (!employee.joiningDate) {
      // Skip employees with a null or undefined joiningDate
      return false
    }

    const date = new Date(employee.joiningDate)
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
