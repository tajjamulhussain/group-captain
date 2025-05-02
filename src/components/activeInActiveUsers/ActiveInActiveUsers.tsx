import { useEffect, useState } from 'react'
import { ArrowDown01, ArrowDown10, Plus } from 'lucide-react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '@src/hooks'
import { useCheckin } from '@src/hooks/useCheckin'
import { useDepartments } from '@src/hooks/useDepartments'
import { tableHeadData } from '@src/pages/(root)/users/data'
import { formatDate, formatTimeFromTimestamp } from '@src/components/functions/functions'
import { Search } from '@src/components/search/Search'
import { Button } from '@src/components/ui/button/Button'
import { Sorting } from '@src/components/ui/sorting/Sorting'
import { Table, TableHead, TableRow } from '@src/components/ui/table'

interface propsType {
  employeeStatus: string
}
// interface AttendanceItem {
//   user_id: number
//   check_in_time: string | null
//   check_out_time: string | null
// }

const ActiveInActiveUsers = ({ employeeStatus }: propsType) => {
  const { fetchAllDepartments, departments } = useDepartments()
  const { handleAuthentication, user } = useAuth()

  const navigate = useNavigate()
  const { pathname } = useLocation()
  const inActiveUserPath = pathname === '/inactiveusers'

  const location = useLocation()
  const department = location.state?.department

  let permision = user?.roles[0].permissions

  const [sortOrder, setSortOrder] = useState<'asc' | 'dsc'>('asc')
  const [isChecked, setIsChecked] = useState(false)
  // const [attendanceHistory, setAttendanceHistory] = useState<AttendanceItem[]>([])
  const [searchParams, setSearchParams] = useState({
    category: 'searchTerm',
    text: '',
  })

  const { fetchAllRecord, allUsers, handleUpdateRecord, fetchHistory, history } = useCheckin()

  let filterDepartmentUser = department ? allUsers.filter((useer) => useer.department?.name === department) : allUsers

  const departmentSearch =
    departments.find((dept) => dept.name.toLowerCase() === searchParams.text.toLowerCase())?.id || searchParams.text
  const search = searchParams.category === 'departmentId' ? departmentSearch : searchParams.text
  const url = searchParams.category && searchParams.text ? `/search?${searchParams.category}=${search}` : ''

  const viewUserAccess = permision?.find((perm) => perm.name === 'view:user')
  const viewDepartmentAccess = permision?.find((perm) => perm.name === 'view:department')
  const createUserAcess = permision?.find((perm) => perm.name === 'create:user')

  const adminHr = user?.roles[0].name === 'admin' || user?.roles[0].name === 'hr'

  useEffect(() => {
    if (searchParams.text === '' && adminHr) {
      fetchAllRecord('/users')
    } else if (searchParams.text === '' && user?.roles[0].name === 'manager') {
      fetchAllDepartments('/departments')
    }
  }, [searchParams.text])

  const handleSearch = () => {
    if (adminHr) {
      fetchAllRecord(`/users${url}`)
    } else if (user?.roles[0].name === 'manager') {
      fetchAllDepartments(`/users${url}`)
    }
  }
  console.log('history', history)
  useEffect(() => {
    if (searchParams.text === '' && adminHr) {
      fetchAllRecord(`/users`)
    } else if (searchParams.text === '' && user?.roles[0].name === 'manager') {
      fetchAllDepartments('/departments')
    }
  }, [isChecked])

  const handleCheckboxChange = async (userId: any, value: any) => {
    if (adminHr) {
      await setIsChecked(value)
      await handleUpdateRecord(`/users/${userId}`, { isCheckInEnabled: value })
      await fetchAllRecord(`/users${url}`)
      await handleAuthentication()
    }
  }

  useEffect(() => {
    if (user?.roles[0]?.name == 'manager' || 'hr') {
      // const fetchAttendanceHistory = async () => {
      //   try {
      //     await fetchHistory('/attendence/history')
      //     console.log(history)
      //     setAttendanceHistory(history?.attendanceHistory || [])
      //   } catch (error) {
      //     console.error('Error fetching attendance history:', error)
      //   }
      // }

      // fetchAttendanceHistory()
      fetchHistory('/attendence/history')
    }
  }, [])

  const employeesUser = filterDepartmentUser?.filter(
    (user) => Array.isArray(user.roles) && !user.roles.some((role) => role.name == 'admin'),
  )
  const rolee = url ? filterDepartmentUser : employeesUser

  const managerDept = user?.department?.name?.toLowerCase()

  const departmentUsers = departments?.flatMap((dept: any) =>
    dept?.name?.toLowerCase() === managerDept ? dept?.employees?.map((employee: any) => ({ ...employee })) : [],
  )

  const usersTableData = (() => {
    if (user?.roles[0]?.name === 'manager') return departmentUsers
    if (['admin', 'hr'].includes(user?.roles[0]?.name ?? '')) return rolee
    return []
  })()

  const employeeUserFilteredData = usersTableData?.map((employee: any) => {
    // Get today's date in YYYY-MM-DD format for comparison
    const today = new Date().toISOString().split('T')[0]

    // Find today's attendance record
    const todayAttendance = history?.attendanceHistory.find(
      (a: any) => a.user_id === employee?.id && new Date(a.check_in_time).toISOString().split('T')[0] === today,
    )

    return {
      id: employee?.id,
      employeeId: employee.employee_id,
      firstName: employee.first_name,
      lastName: employee.last_name,
      Checkin: todayAttendance ? formatTimeFromTimestamp(todayAttendance.check_in_time) : '-',
      Checkout: todayAttendance?.check_out_time ? formatTimeFromTimestamp(todayAttendance.check_out_time) : '-',
      email: employee.email,
      designation: employee.designation,
      department: employee.department?.name || employee.department?.[0]?.name || user?.department?.name,
      joiningDate: employee.joining_date ? formatDate(employee.joining_date) : null,
      lastDate: employee.last_date ? formatDate(employee.last_date) : null,
      employeeStatus: employee.employee_status,
      isCheckInEnabled: employee.is_check_in_enabled,
    }
  })
  const activeEmployees = employeeUserFilteredData.filter((activeUsers) => activeUsers.employeeStatus === employeeStatus)
  const sortedEmployees = Sorting({ sortOrder, data: activeEmployees })

  const toggleSortOrder = () => {
    setSortOrder((prev) => (prev === 'asc' ? 'dsc' : 'asc'))
  }
  console.log('allUsers', allUsers)
  return (
    <div>
      {(viewUserAccess || viewDepartmentAccess) && (
        <div className='space-y-3'>
          <div
            className={`flex flex-row flex-wrap items-center gap-4 ${user?.roles[0].name === 'admin' || 'hr' ? 'justify-center sm:justify-between' : 'justify-evenly'}`}
          >
            <div>
              {(user?.roles[0].name === 'admin' || user?.roles[0].name === 'hr') && (
                <Search searchParams={searchParams} setSearchParams={setSearchParams} handleSearch={handleSearch} />
              )}
            </div>
            <div className='flex flex-wrap gap-3'>
              <div>
                <Button className='text-xs sm:text-sm' shadow='sm' size='xs' onClick={toggleSortOrder}>
                  {sortOrder === 'asc' ?
                    <ArrowDown10 size={11} />
                  : <ArrowDown01 size={11} />}
                  Sorting
                </Button>
              </div>

              <div className=''>
                <Button
                  className='text-xs sm:text-sm'
                  shadow='sm'
                  size='xs'
                  onClick={() => navigate(inActiveUserPath ? '/users' : '/inactiveusers')}
                >
                  {inActiveUserPath ? 'Active Users' : '  Inactive Users'}
                </Button>
              </div>
              <div>
                {createUserAcess && (
                  <Button className='text-xs sm:text-sm' shadow='sm' size='xs' onClick={() => navigate('create-user')}>
                    <Plus size={11} /> Create User
                  </Button>
                )}
              </div>
            </div>
          </div>
          <div className='px-2 md:px-0'>
            <Table>
              <TableHead data={tableHeadData} />
              <TableRow
                data={sortedEmployees}
                searchQuery={''}
                handleCheckboxChange={handleCheckboxChange}
                idColumn={false}
              ></TableRow>
            </Table>
          </div>
        </div>
      )}
    </div>
  )
}

export default ActiveInActiveUsers
