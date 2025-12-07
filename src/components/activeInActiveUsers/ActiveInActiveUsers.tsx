import { useEffect, useState, useMemo, useRef } from 'react'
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
  const [isSearching, setIsSearching] = useState(false)
  const [hasSearched, setHasSearched] = useState(false)
  const [isInitialLoading, setIsInitialLoading] = useState(true)
  const isInitialMount = useRef(true)

  const [searchParams, setSearchParams] = useState({
    text: '',
  })

  const { fetchAllRecord, allUsers, handleUpdateRecord, fetchHistory, history } = useCheckin()

  // Use new 'query' parameter for smart search
  const url = searchParams.text ? `/search?query=${encodeURIComponent(searchParams.text.trim())}` : ''

  const viewUserAccess = permision?.find((perm) => perm.name === 'view:user')
  const viewDepartmentAccess = permision?.find((perm) => perm.name === 'view:department')
  const createUserAcess = permision?.find((perm) => perm.name === 'create:user')

  const adminHr = user?.roles[0].name === 'admin' || user?.roles[0].name === 'hr' || user?.roles[0].name === 'accounts'

  // Filter users based on department only if department is specified in location state
  let filterDepartmentUser = department ? allUsers.filter((useer) => useer.department?.name === department) : allUsers

  useEffect(() => {
    // Skip on initial mount - let the mount useEffect handle it
    if (isInitialMount.current) {
      return
    }
    
    // Only fetch all users if search text is empty AND user hasn't performed a search
    // This prevents automatic fetch after search completes
    // IMPORTANT: Don't fetch if search is currently active (hasSearched && searchParams.text)
    if (hasSearched && searchParams.text) {
      // Search is active, don't interfere
      return
    }
    
    if (searchParams.text === '' && !hasSearched && adminHr) {
      setIsSearching(false)
      fetchAllRecord('/users')
    } else if (searchParams.text === '' && !hasSearched && user?.roles[0].name === 'manager') {
      setIsSearching(false)
      fetchAllDepartments('/departments')
    } else if (searchParams.text === '') {
      // Reset hasSearched when search is cleared
      setHasSearched(false)
    }
  }, [searchParams.text, adminHr, user?.roles, hasSearched])

  const handleSearch = async (event: any) => {
    event.preventDefault()
    if (!searchParams.text.trim()) {
      // If search is empty, reset to show all users
      setHasSearched(false)
      if (adminHr) {
        await fetchAllRecord('/users')
      } else if (user?.roles[0].name === 'manager') {
        await fetchAllDepartments('/departments')
      }
      return
    }
    
    setIsSearching(true)
    setHasSearched(true)
    try {
      if (adminHr) {
        await fetchAllRecord(`/users${url}`)
      } else if (user?.roles[0].name === 'manager') {
        await fetchAllDepartments(`/users${url}`)
      }
    } finally {
      setIsSearching(false)
    }
  }

  useEffect(() => {
    // Skip on initial mount
    if (isInitialMount.current) {
      return
    }
    
    // Only refetch when checkboxes change if we're not in search mode
    if (searchParams.text === '' && !hasSearched && adminHr) {
      fetchAllRecord(`/users`)
    } else if (searchParams.text === '' && !hasSearched && user?.roles[0].name === 'manager') {
      fetchAllDepartments('/departments')
    } else if (hasSearched && searchParams.text) {
      // If search is active and checkbox changes, refetch with current search
      const currentUrl = searchParams.text ? `/search?query=${encodeURIComponent(searchParams.text.trim())}` : ''
      if (adminHr) {
        fetchAllRecord(`/users${currentUrl}`)
      } else if (user?.roles[0].name === 'manager') {
        fetchAllDepartments(`/users${currentUrl}`)
      }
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
    // Initial data fetch on component mount - only once
    if (isInitialMount.current) {
      setIsInitialLoading(true)
      const loadInitialData = async () => {
        try {
          if (adminHr) {
            await fetchAllRecord('/users')
          } else if (user?.roles[0].name === 'manager') {
            await fetchAllDepartments('/departments')
          }
          
          if (user?.roles[0]?.name == 'manager' || 'hr') {
            await fetchHistory('/attendence/history')
          }
        } finally {
          setIsInitialLoading(false)
          isInitialMount.current = false
        }
      }
      loadInitialData()
    }
  }, []) // Only run on mount

  const employeesUser = filterDepartmentUser?.filter(
    (user) => Array.isArray(user.roles) && !user.roles.some((role) => role.name == 'admin'),
  )
  // When search is active (hasSearched), use filterDepartmentUser (which contains search results)
  // When no search, use employeesUser (filtered to exclude admins)
  const rolee = hasSearched && searchParams.text ? filterDepartmentUser : employeesUser

  const managerDept = user?.department?.name?.toLowerCase()

  const departmentUsers = departments?.flatMap((dept: any) =>
    dept?.name?.toLowerCase() === managerDept ? dept?.employees?.map((employee: any) => ({ ...employee })) : [],
  )

  const usersTableData = (() => {
    if (user?.roles[0]?.name === 'manager') return departmentUsers
    if (['admin', 'hr', 'accounts'].includes(user?.roles[0]?.name ?? '')) return rolee
    return []
  })()

  const employeeUserFilteredData = useMemo(() => {
    if (!usersTableData || usersTableData.length === 0) {
      return []
    }
    
    return usersTableData.map((employee: any) => {
      // Get today's date in YYYY-MM-DD format for comparison
      const today = new Date().toISOString().split('T')[0]

      // Find today's attendance record
      const todayAttendance = history?.attendanceHistory?.find(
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
  }, [usersTableData, history, user?.department?.name])

  const activeEmployees = employeeUserFilteredData.filter((activeUsers) => employeeStatus?.includes(activeUsers?.employeeStatus))
  const activeEmployessDepartment = activeEmployees.filter((employe) => employe.department === deptValue)

  const sortedEmployees = Sorting({ sortOrder, data: deptValue ? activeEmployessDepartment : activeEmployees })

  // Calculate user statistics
  const userStats = useMemo(() => {
    const totalUsers = employeeUserFilteredData?.length || 0
    const activeUsers = employeeUserFilteredData?.filter((user) => 
      ['Probation', 'Permanent'].includes(user.employeeStatus)
    ).length || 0
    const inactiveUsers = employeeUserFilteredData?.filter((user) => 
      ['Resigned', 'Terminated'].includes(user.employeeStatus)
    ).length || 0
    const currentViewCount = sortedEmployees?.length || 0

    return {
      totalUsers,
      activeUsers,
      inactiveUsers,
      currentViewCount,
    }
  }, [employeeUserFilteredData, sortedEmployees])

  const toggleSortOrder = () => {
    setSortOrder((prev) => (prev === 'asc' ? 'dsc' : 'asc'))
  }
  const handleCreateUser = () => {
    deptValue ? navigate('/users/create-user') : navigate('create-user')
  }

  const isActiveUsersPage = !inActiveUserPath

  return (
    <div className='min-h-screen bg-slate-100'>
      {(viewUserAccess || viewDepartmentAccess) && (
        <div className='mx-auto flex max-w-7xl flex-col gap-8 px-4 pb-16 pt-10 sm:px-6 lg:px-8'>
          {/* Header Section with Stats */}
          <section className='overflow-hidden rounded-3xl border border-slate-200/60 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8 shadow-xl shadow-slate-900/20 sm:p-10'>
            <div className='flex flex-col gap-6'>
              <div className='flex flex-col gap-6 text-white lg:flex-row lg:items-center lg:justify-between'>
                <div className='space-y-3'>
                  <p className='text-xs font-semibold uppercase tracking-[0.4em] text-slate-200/80'>User Management</p>
                  <h1 className='text-3xl font-semibold sm:text-4xl'>
                    {isActiveUsersPage ? 'Active Users' : 'Inactive Users'}
                  </h1>
                  <p className='max-w-2xl text-sm text-slate-100/80'>
                    {isActiveUsersPage 
                      ? 'View and manage active employees in your organization. Track attendance, departments, and employee details.'
                      : 'View employees who have resigned or been terminated from the organization.'}
                  </p>
                </div>
                <div className='flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6'>
                  {isActiveUsersPage ? (
                    <>
                      <div className='flex min-w-[160px] flex-col items-center rounded-2xl border border-white/10 bg-white/10 px-6 py-5 text-center backdrop-blur'>
                        <p className='text-[11px] font-semibold uppercase tracking-[0.35em] text-slate-200/70'>Total Users</p>
                        <p className='mt-2 text-3xl font-semibold tracking-tight'>{userStats.totalUsers.toString().padStart(2, '0')}</p>
                      </div>
                      <div className='flex min-w-[160px] flex-col items-center rounded-2xl border border-white/10 bg-white/10 px-6 py-5 text-center backdrop-blur'>
                        <p className='text-[11px] font-semibold uppercase tracking-[0.35em] text-slate-200/70'>Active</p>
                        <p className='mt-2 text-3xl font-semibold tracking-tight text-emerald-200'>{userStats.activeUsers.toString().padStart(2, '0')}</p>
                      </div>
                      <div className='flex min-w-[160px] flex-col items-center rounded-2xl border border-white/10 bg-white/10 px-6 py-5 text-center backdrop-blur'>
                        <p className='text-[11px] font-semibold uppercase tracking-[0.35em] text-slate-200/70'>Inactive</p>
                        <p className='mt-2 text-3xl font-semibold tracking-tight text-rose-200'>{userStats.inactiveUsers.toString().padStart(2, '0')}</p>
                      </div>
                      <div className='flex min-w-[160px] flex-col items-center rounded-2xl border border-white/10 bg-white/10 px-6 py-5 text-center backdrop-blur'>
                        <p className='text-[11px] font-semibold uppercase tracking-[0.35em] text-slate-200/70'>Showing</p>
                        <p className='mt-2 text-3xl font-semibold tracking-tight text-blue-200'>{userStats.currentViewCount.toString().padStart(2, '0')}</p>
                      </div>
                    </>
                  ) : (
                    <div className='flex min-w-[160px] flex-col items-center rounded-2xl border border-white/10 bg-white/10 px-6 py-5 text-center backdrop-blur'>
                      <p className='text-[11px] font-semibold uppercase tracking-[0.35em] text-slate-200/70'>Inactive Users</p>
                      <p className='mt-2 text-3xl font-semibold tracking-tight text-rose-200'>{userStats.currentViewCount.toString().padStart(2, '0')}</p>
                    </div>
                  )}
                </div>
              </div>
              
              {/* Action Buttons */}
              <div className='flex flex-wrap items-center gap-3 border-t border-white/10 pt-6'>
                <Button
                  className='text-xs sm:text-sm bg-white/10 text-white hover:bg-white/20 border border-white/20'
                  shadow='sm'
                  size='xs'
                  onClick={() => navigate(inActiveUserPath ? '/users' : '/inactiveusers')}
                >
                  {inActiveUserPath ? 'Active Users' : 'Inactive Users'}
                </Button>
                {createUserAcess && (
                  <Button 
                    className='text-xs sm:text-sm bg-white/10 text-white hover:bg-white/20 border border-white/20' 
                    shadow='sm' 
                    size='xs' 
                    onClick={handleCreateUser}
                  >
                    <Plus size={11} /> Create User
                  </Button>
                )}
              </div>
            </div>
          </section>

          {/* Users Table Section */}
          <section className='rounded-3xl border border-slate-200/70 bg-white/85 px-6 py-6 shadow-sm backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-lg sm:px-8 sm:py-8'>
            <div className='mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
              <div>
                <p className='text-xs font-semibold uppercase tracking-[0.3em] text-slate-500'>
                  {isActiveUsersPage ? 'Active Employees' : 'Inactive Employees'}
                </p>
                <h2 className='mt-1 text-2xl font-semibold text-slate-900'>
                  {isActiveUsersPage ? 'User Directory' : 'Inactive User Directory'}
                </h2>
              </div>
              <div className='flex flex-wrap items-center gap-3'>
                {(user?.roles[0].name === 'admin' || user?.roles[0].name === 'hr' || user?.roles[0].name === 'accounts') && (
                  <div className='w-full sm:w-auto'>
                    <Search searchParams={searchParams} setSearchParams={setSearchParams} handleSearch={handleSearch} />
                  </div>
                )}
                <Button className='text-xs sm:text-sm' shadow='sm' size='xs' onClick={toggleSortOrder}>
                  {sortOrder === 'asc' ?
                    <ArrowDown10 size={11} />
                  : <ArrowDown01 size={11} />}
                  Sorting
                </Button>
              </div>
            </div>

            {(isInitialLoading || isSearching) ? (
              <div className='flex items-center justify-center rounded-2xl border border-slate-200/70 bg-white px-6 py-20'>
                <div className='flex flex-col items-center gap-4'>
                  <div className='h-8 w-8 animate-spin rounded-full border-4 border-slate-200 border-t-slate-600'></div>
                  <p className='text-sm font-medium text-slate-500'>
                    {isInitialLoading ? 'Loading users...' : 'Searching...'}
                  </p>
                </div>
              </div>
            ) : sortedEmployees && sortedEmployees.length > 0 ? (
              <div className='overflow-hidden rounded-2xl border border-slate-200/70 bg-white shadow-sm'>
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
            ) : (
              <div className='rounded-2xl border border-slate-200/70 bg-slate-50/50 px-6 py-12 text-center'>
                <p className='text-sm font-medium text-slate-500'>
                  {isActiveUsersPage ? 'No active users found' : 'No inactive users found'}
                </p>
                <p className='mt-1 text-xs text-slate-400'>
                  {isActiveUsersPage 
                    ? 'Active users will appear here once they are added to the system.'
                    : 'Inactive users will appear here once employees are resigned or terminated.'}
                </p>
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  )
}

export default ActiveInActiveUsers
