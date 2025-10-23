import { useEffect, useState } from 'react'
import { ArrowDown01, ArrowDown10, Plus } from 'lucide-react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '@src/hooks'
import { useCheckin } from '@src/hooks/useCheckin'
import { useDepartments } from '@src/hooks/useDepartments'
import { tableHeadData } from '@src/pages/(root)/users/data'
import { dateFormat, formatTimeFromTimestamp } from '@src/components/functions/functions'
import { Search } from '@src/components/search/Search'
import { Button } from '@src/components/ui/button/Button'
import { Sorting } from '@src/components/ui/sorting/Sorting'
import { Table, TableHead, TableRow } from '@src/components/ui/table'

interface propsType {
  employeeStatus: string[]
}

const ActiveInActiveUsers = ({ employeeStatus }: propsType) => {
  const { fetchAllDepartments, departments } = useDepartments()
  const { handleAuthentication, user } = useAuth()

  const navigate = useNavigate()
  const { pathname } = useLocation()
  const inActiveUserPath = pathname === '/inactiveusers'

  const location = useLocation()
  const department = location.state?.department

  const params = new URLSearchParams(window.location.search)
  const deptValue = params.get('dept') // Returns "MERN"

  let permision = user?.roles[0].permissions

  const [sortOrder, setSortOrder] = useState<'asc' | 'dsc'>('dsc')
  const [isChecked, setIsChecked] = useState(false)
  const [isDisabled, setIsDisabled] = useState(false)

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

  const adminHr = user?.roles[0].name === 'admin' || user?.roles[0].name === 'hr' || user?.roles[0].name === 'accounts'

  useEffect(() => {
    if (searchParams.text === '' && adminHr) {
      fetchAllRecord('/users')
    } else if (searchParams.text === '' && user?.roles[0].name === 'manager') {
      fetchAllDepartments('/departments')
    }
  }, [searchParams.text])

  const handleSearch = (event: any) => {
    event.preventDefault()
    if (adminHr) {
      fetchAllRecord(`/users${url}`)
    } else if (user?.roles[0].name === 'manager') {
      fetchAllDepartments(`/users${url}`)
    }
  }

  useEffect(() => {
    if (searchParams.text === '' && adminHr) {
      fetchAllRecord(`/users`)
    } else if (searchParams.text === '' && user?.roles[0].name === 'manager') {
      fetchAllDepartments('/departments')
    }
  }, [isChecked, isDisabled])

  const handleCheckboxChange = async (userId: any, value: any) => {
    if (adminHr) {
      await setIsChecked(value) // For UI feedback (optional)
      await handleUpdateRecord(`/users/${userId}`, { isCheckInEnabled: value })
      await fetchAllRecord(`/users${url}`)
      await handleAuthentication()
    }
  }

  const handleDisableCheckboxChange = async (userId: any, value: any) => {
    if (adminHr || user?.roles[0].name === 'manager') {
      await setIsDisabled(value) // For UI feedback (optional)
      await handleUpdateRecord(`/users/${userId}`, { disableIpRestriction: value })
      // await fetchAllRecord(`/users${url}`)
      user?.roles[0].name === 'manager' ? await fetchAllRecord(`/departments/${url}`) : await fetchAllRecord(`/users/${url}`)
      await fetchAllRecord(`/departments/${url}`)
      await handleAuthentication()
    }
  }

  useEffect(() => {
    if (user?.roles[0]?.name == 'manager' || 'hr') {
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
    if (['admin', 'hr', 'accounts'].includes(user?.roles[0]?.name ?? '')) return rolee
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
      cnicNumber: employee.cnic_number,
      Checkin: todayAttendance ? formatTimeFromTimestamp(todayAttendance.check_in_time) : '-',
      Checkout: todayAttendance?.check_out_time ? formatTimeFromTimestamp(todayAttendance.check_out_time) : '-',
      email: employee.email,
      designation: employee.designation,
      department: employee.department?.name || employee.department?.[0]?.name || user?.department?.name,
      teams: employee.teams?.name,
      joiningDate: employee.joining_date ? dateFormat(employee.joining_date) : null,
      lastDate: employee.last_date ? dateFormat(employee.last_date) : null,
      employeeStatus: employee.employee_status,
      isCheckInEnabled: employee.is_check_in_enabled,
      disableIp: employee.disable_ip_restriction,
    }
  })

  const activeEmployees = employeeUserFilteredData.filter((activeUsers) => employeeStatus?.includes(activeUsers?.employeeStatus))
  const activeEmployessDepartment = activeEmployees.filter((employe) => employe.department === deptValue)

  const sortedEmployees = Sorting({ sortOrder, data: deptValue ? activeEmployessDepartment : activeEmployees })

  const toggleSortOrder = () => {
    setSortOrder((prev) => (prev === 'asc' ? 'dsc' : 'asc'))
  }
  const handleCreateUser = () => {
    deptValue ? navigate('/users/create-user') : navigate('create-user')
  }

  return (
    <div>
      {(viewUserAccess || viewDepartmentAccess) && (
        <div className='space-y-3'>
          <div
            className={`flex flex-row flex-wrap items-center gap-4 ${user?.roles[0].name === 'admin' || 'hr' ? 'justify-center sm:justify-between' : 'justify-evenly'}`}
          >
            <div>
              {(user?.roles[0].name === 'admin' || user?.roles[0].name === 'hr' || user?.roles[0].name === 'accounts') && (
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
                  <Button className='text-xs sm:text-sm' shadow='sm' size='xs' onClick={handleCreateUser}>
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
                handleDisableCheckboxChange={handleDisableCheckboxChange}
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
