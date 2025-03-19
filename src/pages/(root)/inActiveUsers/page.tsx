// import { useEffect, useState } from 'react'
// import { ArrowDown01, ArrowDown10, Plus } from 'lucide-react'
// import { useNavigate } from 'react-router-dom'
// import { useAuth } from '@src/hooks'
// import { useCheckin } from '@src/hooks/useCheckin'
// import { useDepartments } from '@src/hooks/useDepartments'
// import { tableHeadData } from '@src/pages/(root)/users/data'
// import { formatDate, formatTimeFromTimestamp } from '@src/components/functions/functions'
// import { Search } from '@src/components/search/Search'
// import { Button } from '@src/components/ui/button/Button'
// import { Sorting } from '@src/components/ui/sorting/Sorting'
// import { Table, TableHead, TableRow } from '@src/components/ui/table'
// import { hasPermission } from '@src/utils/validations/hasPermission'
import ActiveInActiveUsers from '@src/components/activeInActiveUsers/ActiveInActiveUsers'

// export const meta = {
//   roles: ['admin', 'hr', 'manager'],
// }

// export default function UsersPage({ permissions }: PageProps) {
//   const [sortOrder, setSortOrder] = useState<'asc' | 'dsc'>('asc')
//   const [isChecked, setIsChecked] = useState(false)
//   const [searchParams, setSearchParams] = useState({
//     category: 'searchTerm',
//     text: '',
//   })

//   const { fetchAllRecord, allUsers, handleUpdateRecord } = useCheckin()
//   const { fetchAllDepartments, departments } = useDepartments()
//   const { handleAuthentication, user } = useAuth()
//   const navigate = useNavigate()

//   const departmentSearch =
//     departments.find((dept) => dept.name.toLowerCase() === searchParams.text.toLowerCase())?.id || searchParams.text
//   const search = searchParams.category === 'departmentId' ? departmentSearch : searchParams.text
//   const url = searchParams.category && searchParams.text ? `/search?${searchParams.category}=${search}` : ''

//   const viewUserAccess = hasPermission(permissions, 'view:user')
//   const viewDepartmentAccess = hasPermission(permissions, 'view:department')
//   const createUserAcess = hasPermission(permissions, 'create:user')

//   const adminHr = user?.roles[0].name === 'admin' || user?.roles[0].name === 'hr'

//   useEffect(() => {
//     if (searchParams.text === '' && adminHr) {
//       fetchAllRecord('/users')
//     } else if (searchParams.text === '' && user?.roles[0].name === 'manager') {
//       fetchAllDepartments('/departments')
//     }
//   }, [searchParams.text])

//   const handleSearch = () => {
//     if (adminHr) {
//       fetchAllRecord(`/users${url}`)
//     } else if (user?.roles[0].name === 'manager') {
//       fetchAllDepartments(`/users${url}`)
//     }
//   }

//   useEffect(() => {
//     if (searchParams.text === '' && adminHr) {
//       fetchAllRecord(`/users`)
//     } else if (searchParams.text === '' && user?.roles[0].name === 'manager') {
//       fetchAllDepartments('/departments')
//     }
//   }, [isChecked])

//   const handleCheckboxChange = async (userId: any, value: any) => {
//     if (adminHr) {
//       await setIsChecked(value)
//       await handleUpdateRecord(`/users/${userId}`, { isCheckInEnabled: value })
//       await fetchAllRecord(`/users${url}`)
//       await handleAuthentication()
//     }
//   }

//   const employeesUser = allUsers?.filter((user) => Array.isArray(user.roles) && !user.roles.some((role) => role.name == 'admin'))
//   const rolee = url ? allUsers : employeesUser

//   const departmentUsers = departments?.flatMap((dept: any) => dept?.employees?.map((employee: any) => ({ ...employee })))

//   const usersTableData = (() => {
//     if (user?.roles[0]?.name === 'manager') return departmentUsers
//     if (['admin', 'hr'].includes(user?.roles[0]?.name ?? '')) return rolee
//     return []
//   })()

//   const employeeUserFilteredData = usersTableData?.map((employee: any) => ({
//     id: employee?.id,
//     employeeId: employee.employee_id,
//     firstName: employee.first_name,
//     lastName: employee.last_name,
//     Checkin: formatTimeFromTimestamp(employee.check_in_time) || '-',
//     Checkout: formatTimeFromTimestamp(employee.check_out_time) || '-',
//     email: employee.email,
//     designation: employee.designation,
//     department: employee.department?.name || employee.department?.[0]?.name || user?.department?.name,
//     joiningDate: employee.joining_date ? formatDate(employee.joining_date) : null,
//     lastDate: employee.last_date ? formatDate(employee.last_date) : null,
//     employeeStatus: employee.employee_status,
//     isCheckInEnabled: employee.is_check_in_enabled,
//   }))
//   const activeEmployees = employeeUserFilteredData.filter((activeUsers) => activeUsers.employeeStatus !== 'Active')
//   const sortedEmployees = Sorting({ sortOrder, data: activeEmployees })

//   const toggleSortOrder = () => {
//     setSortOrder((prev) => (prev === 'asc' ? 'dsc' : 'asc'))
//   }

//   return (
//     <div>
//       {(viewUserAccess || viewDepartmentAccess) && (
//         <div className='space-y-3'>
//           <div className='flex flex-row justify-between'>
//             <Button className='text-sm' shadow='sm' size='xs' onClick={toggleSortOrder}>
//               {sortOrder === 'asc' ?
//                 <ArrowDown10 size={18} />
//               : <ArrowDown01 size={18} />}
//               Sorting
//             </Button>

//             {user?.roles[0].name === 'admin' && (
//               <Search searchParams={searchParams} setSearchParams={setSearchParams} handleSearch={handleSearch} />
//             )}

//             {createUserAcess && (
//               <Button className='text-sm' shadow='sm' size='xs' onClick={() => navigate('create-user')}>
//                 <Plus size={18} /> Create User
//               </Button>
//             )}
//           </div>
//           <Table>
//             <TableHead data={tableHeadData} />
//             <TableRow
//               data={sortedEmployees}
//               searchQuery={''}
//               handleCheckboxChange={handleCheckboxChange}
//               idColumn={false}
//             ></TableRow>
//           </Table>
//         </div>
//       )}
//     </div>
//   )
// }

const page = () => {
  return <ActiveInActiveUsers employeeStatus='Inactive' />
}

export default page
