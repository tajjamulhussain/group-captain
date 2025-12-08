import { useEffect, useState, useMemo, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { useAuth } from '@src/hooks'
import { useCheckin } from '@src/hooks/useCheckin'
import { useDepartments } from '@src/hooks/useDepartments'
import { tableHeadData } from '@src/pages/(root)/users/data'
import { dateFormat } from '@src/components/functions/functions'
import { Search } from '@src/components/search/Search'
import { Button } from '@src/components/ui/button/Button'
import { Sorting } from '@src/components/ui/sorting/Sorting'
import { Table, TableHead, TableRow } from '@src/components/ui/table'
import { ArrowDown01, ArrowDown10 } from 'lucide-react'

interface propsType {
  employeeStatus: string[]
}

const DepartmentUsers = ({ employeeStatus }: propsType) => {
  const { handleAuthentication, user } = useAuth()
  const { fetchAllRecord, allUsers, handleUpdateRecord, setAllUsers } = useCheckin()
  const { fetchAllDepartments } = useDepartments()

  const location = useLocation()
  const params = new URLSearchParams(window.location.search)
  const deptValue = params.get('dept') // Returns department name like "Admin"

  const [sortOrder, setSortOrder] = useState<'asc' | 'dsc'>('dsc')
  const [isSearching, setIsSearching] = useState(false)
  const [hasSearched, setHasSearched] = useState(false)
  const [isInitialLoading, setIsInitialLoading] = useState(true)
  const isInitialMount = useRef(true)

  const [searchParams, setSearchParams] = useState({
    text: '',
  })

  const adminHr = user?.roles[0].name === 'admin' || user?.roles[0].name === 'hr' || user?.roles[0].name === 'accounts'

  // Build URL with search query
  const buildSearchUrl = () => {
    const params = new URLSearchParams()
    if (searchParams.text && searchParams.text.trim() !== '') {
      params.append('query', searchParams.text.trim())
    }
    const queryString = params.toString()
    return queryString ? `/search?${queryString}` : ''
  }

  // Initial data fetch
  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false
      const fetchData = async () => {
        setIsInitialLoading(true)
        try {
          if (adminHr) {
            await fetchAllRecord('/users')
            // Removed fetchHistory('/attendance-history') - endpoint doesn't exist, causing 404
            // Attendance history is not needed for department users page
          } else if (user?.roles[0].name === 'manager') {
            await fetchAllDepartments('/departments')
            // Removed fetchHistory('/attendance-history') - endpoint doesn't exist, causing 404
            // Attendance history is not needed for department users page
          }
        } catch (error) {
        } finally {
          setIsInitialLoading(false)
        }
      }
      fetchData()
    }
  }, [adminHr, user?.roles, fetchAllRecord, fetchAllDepartments])

  // Handle search
  const handleSearch = async () => {
    const searchText = searchParams.text?.trim() || ''
    const url = buildSearchUrl()

    if (!searchText && !url) {
      // If search is empty, reset to show all users
      setIsSearching(true)
      setHasSearched(false)
      try {
        if (adminHr) {
          await fetchAllRecord('/users')
        } else if (user?.roles[0].name === 'manager') {
          await fetchAllDepartments('/departments')
        }
      } finally {
        setIsSearching(false)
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

  // Filter users by department and status
  const usersTableData = allUsers || []
  const employeeUserFilteredData = useMemo(() => {
    if (!usersTableData || usersTableData.length === 0) {
      return []
    }
    
    return usersTableData
      .filter((employee: any) => {
        const hasAdminRole = Array.isArray(employee.roles) && employee.roles.some((role: any) => role.name === 'admin')
        return !hasAdminRole
      })
      .map((employee: any) => {
        const departmentName = employee.department?.name || employee.department?.[0]?.name || user?.department?.name || ''
        
        return {
          id: employee.id,
          user_id: employee.id,
          'Employee Id': employee.employee_id || employee.employeeId,
          'First Name': employee.first_name || employee.firstName,
          'Last Name': employee.last_name || employee.lastName,
          'Cnic Number': employee.cnic_number || '',
          Checkin: '-', // Removed attendance history dependency - endpoint doesn't exist
          Checkout: '-', // Removed attendance history dependency - endpoint doesn't exist
          Email: employee.email,
          Designation: employee.designation || '',
          Department: departmentName,
          'Team Name': employee.teams?.name || '',
          'Joining Date': employee.joining_date ? dateFormat(employee.joining_date) : null,
          'Last Date': employee.last_date ? dateFormat(employee.last_date) : null,
          'Employee Status': employee.employee_status,
          'Enable Check In': Boolean(employee.is_check_in_enabled),
          'Disable IP': Boolean(employee.disable_ip_restriction),
        }
      })
  }, [usersTableData, user?.department?.name])

  // Filter by employee status and department
  // Use case-insensitive comparison for department name
  const activeEmployees = employeeUserFilteredData.filter((activeUsers) => employeeStatus?.includes(activeUsers?.['Employee Status']))
  const activeEmployessDepartment = useMemo(() => {
    if (!deptValue) return []
    
    return activeEmployees.filter((employe) => {
      const empDept = String(employe.Department || '').trim()
      const targetDept = String(deptValue || '').trim()
      // Case-insensitive comparison
      return empDept.toLowerCase() === targetDept.toLowerCase()
    })
  }, [activeEmployees, deptValue])

  // Apply frontend sorting by employeeId
  const sortedEmployees = useMemo(() => {
    return Sorting({ sortOrder, data: activeEmployessDepartment })
  }, [sortOrder, activeEmployessDepartment])

  // Calculate department-specific stats
  const departmentStats = useMemo(() => {
    if (!deptValue) {
      return { totalInDept: 0, activeInDept: 0, inactiveInDept: 0, showing: 0 }
    }
    
    const targetDept = String(deptValue).trim().toLowerCase()
    const deptEmployees = employeeUserFilteredData.filter((emp) => {
      const empDept = String(emp.Department || '').trim().toLowerCase()
      return empDept === targetDept
    })
    const totalInDept = deptEmployees.length
    const activeInDept = deptEmployees.filter((emp) => employeeStatus?.includes(emp?.['Employee Status'])).length
    const inactiveInDept = deptEmployees.filter((emp) => !employeeStatus?.includes(emp?.['Employee Status'])).length

    return {
      totalInDept,
      activeInDept,
      inactiveInDept,
      showing: sortedEmployees?.length || 0,
    }
  }, [employeeUserFilteredData, deptValue, employeeStatus, sortedEmployees])

  const toggleSortOrder = () => {
    setSortOrder((prev) => (prev === 'asc' ? 'dsc' : 'asc'))
  }

  const handleCheckboxChange = async (userId: any, value: any) => {
    if (adminHr) {
      // Convert value to boolean to ensure consistency
      const boolValue = Boolean(value)
      
      // Optimistic update - update local state immediately without refetching
      // Use functional update to ensure we get the latest state
      if (setAllUsers) {
        setAllUsers((prevUsers: any[]) => {
          const updatedUsers = prevUsers.map((user: any) =>
            user.id === userId ? { ...user, is_check_in_enabled: boolValue } : user
          )
          // Force React to recognize this as a new array reference
          return [...updatedUsers]
        })
      }
      
      try {
        await handleUpdateRecord(`/users/${userId}`, { isCheckInEnabled: boolValue })
        // Removed handleAuthentication() and fetchHistory() to prevent table reload
        // Optimistic update already handles the UI change
      } catch (error) {
        // Revert on error - refetch all data
        if (adminHr) {
          await fetchAllRecord('/users')
        } else if (user?.roles[0].name === 'manager') {
          await fetchAllDepartments('/departments')
        }
      }
    }
  }

  const handleDisableCheckboxChange = async (userId: any, value: any) => {
    if (adminHr || user?.roles[0].name === 'manager') {
      // Convert value to boolean to ensure consistency
      const boolValue = Boolean(value)
      
      // Optimistic update - update local state immediately without refetching
      // Use functional update to ensure we get the latest state
      if (setAllUsers) {
        setAllUsers((prevUsers: any[]) => {
          const updatedUsers = prevUsers.map((user: any) =>
            user.id === userId ? { ...user, disable_ip_restriction: boolValue } : user
          )
          // Force React to recognize this as a new array reference
          return [...updatedUsers]
        })
      }
      
      try {
        await handleUpdateRecord(`/users/${userId}`, { disableIpRestriction: boolValue })
        // Removed handleAuthentication() to prevent table reload
        // Optimistic update already handles the UI change
      } catch (error) {
        // Revert on error - refetch all data
        if (adminHr) {
          await fetchAllRecord('/users')
        } else if (user?.roles[0].name === 'manager') {
          await fetchAllDepartments('/departments')
        }
      }
    }
  }

  return (
    <div className='min-h-screen bg-slate-100'>
      <div className='mx-auto flex max-w-7xl flex-col gap-8 px-4 pb-16 pt-10 sm:px-6 lg:px-8'>
        {/* Header Section with Department Stats */}
        <section className='overflow-hidden rounded-3xl border border-slate-200/60 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8 shadow-xl shadow-slate-900/20 sm:p-10'>
          <div className='flex flex-col gap-6 text-white lg:flex-row lg:items-center lg:justify-between'>
            <div className='space-y-3'>
              <p className='text-xs font-semibold uppercase tracking-[0.4em] text-slate-200/80'>Department Management</p>
              <h1 className='text-3xl font-semibold sm:text-4xl'>{deptValue || 'Department'} Users</h1>
              <p className='max-w-2xl text-sm text-slate-100/80'>
                View and manage employees in the {deptValue || 'selected'} department.
              </p>
            </div>
            <div className='flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6'>
              <div className='flex min-w-[160px] flex-col items-center rounded-2xl border border-white/10 bg-white/10 px-6 py-5 text-center backdrop-blur'>
                <p className='text-[11px] font-semibold uppercase tracking-[0.35em] text-slate-200/70'>Total in Dept</p>
                <p className='mt-2 text-3xl font-semibold tracking-tight'>{departmentStats.totalInDept.toString().padStart(2, '0')}</p>
              </div>
              <div className='flex min-w-[160px] flex-col items-center rounded-2xl border border-white/10 bg-white/10 px-6 py-5 text-center backdrop-blur'>
                <p className='text-[11px] font-semibold uppercase tracking-[0.35em] text-slate-200/70'>Active</p>
                <p className='mt-2 text-3xl font-semibold tracking-tight text-emerald-200'>{departmentStats.activeInDept.toString().padStart(2, '0')}</p>
              </div>
              <div className='flex min-w-[160px] flex-col items-center rounded-2xl border border-white/10 bg-white/10 px-6 py-5 text-center backdrop-blur'>
                <p className='text-[11px] font-semibold uppercase tracking-[0.35em] text-slate-200/70'>Inactive</p>
                <p className='mt-2 text-3xl font-semibold tracking-tight text-rose-200'>{departmentStats.inactiveInDept.toString().padStart(2, '0')}</p>
              </div>
              <div className='flex min-w-[160px] flex-col items-center rounded-2xl border border-white/10 bg-white/10 px-6 py-5 text-center backdrop-blur'>
                <p className='text-[11px] font-semibold uppercase tracking-[0.35em] text-slate-200/70'>Showing</p>
                <p className='mt-2 text-3xl font-semibold tracking-tight text-blue-200'>{departmentStats.showing.toString().padStart(2, '0')}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Users Table Section */}
        <section className='rounded-3xl border border-slate-200/70 bg-white/85 px-6 py-6 shadow-sm backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-lg sm:px-8 sm:py-8'>
          <div className='mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
            <div>
              <p className='text-xs font-semibold uppercase tracking-[0.3em] text-slate-500'>Department Employees</p>
              <h2 className='mt-1 text-2xl font-semibold text-slate-900'>{deptValue || 'Department'} Directory</h2>
            </div>
            <div className='flex flex-wrap items-center gap-3'>
              {adminHr && (
                <div className='w-full sm:w-auto'>
                  <Search searchParams={searchParams} setSearchParams={setSearchParams} handleSearch={handleSearch} />
                </div>
              )}
              <Button className='text-xs sm:text-sm' shadow='sm' size='xs' onClick={toggleSortOrder}>
                {sortOrder === 'asc' ? <ArrowDown10 size={11} /> : <ArrowDown01 size={11} />}
                Sorting
              </Button>
            </div>
          </div>

          {(isInitialLoading || isSearching) ? (
            <div className='flex items-center justify-center rounded-2xl border border-slate-200/70 bg-white px-6 py-20'>
              <div className='flex flex-col items-center gap-4'>
                <div className='h-8 w-8 animate-spin rounded-full border-4 border-slate-200 border-t-slate-600'></div>
                <p className='text-sm font-medium text-slate-500'>
                  {isInitialLoading ? 'Loading users...' : isSearching && !hasSearched ? 'Loading all users...' : 'Searching...'}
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
              <p className='text-sm font-medium text-slate-500'>No active users found in this department</p>
              <p className='mt-1 text-xs text-slate-400'>Active users will appear here once they are added to the system.</p>
            </div>
          )}
        </section>
      </div>
    </div>
  )
}

export default DepartmentUsers

