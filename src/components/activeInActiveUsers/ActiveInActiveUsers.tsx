import { useEffect, useState, useMemo, useRef } from 'react'
import { ArrowDown01, ArrowDown10, Plus, ChevronDown, ChevronUp } from 'lucide-react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '@src/hooks'
import { useCheckin } from '@src/hooks/useCheckin'
import { useDepartments } from '@src/hooks/useDepartments'
import { useTeam } from '@src/hooks/useTeam'
import { tableHeadData } from '@src/pages/(root)/users/data'
import { dateFormat, formatTimeFromTimestamp } from '@src/components/functions/functions'
import { Search } from '@src/components/search/Search'
import { Button } from '@src/components/ui/button/Button'
import { Sorting } from '@src/components/ui/sorting/Sorting'
import { Table, TableHead, TableRow } from '@src/components/ui/table'
import { AdvanceFilters } from './AdvanceFilters'

interface propsType {
  employeeStatus: string[]
}

const ActiveInActiveUsers = ({ employeeStatus }: propsType) => {
  const { fetchAllDepartments, departments } = useDepartments()
  const { fetchAllTeam, team } = useTeam()
  const { user } = useAuth()

  const navigate = useNavigate()
  const { pathname } = useLocation()
  const inActiveUserPath = pathname === '/inactiveusers'

  const location = useLocation()
  const department = location.state?.department

  // Only get deptValue if we're NOT on the departments/users route
  // The departments/users route has its own component now
  const params = new URLSearchParams(window.location.search)
  const deptValue = pathname.startsWith('/departments/users') ? null : params.get('dept')

  let permision = user?.roles[0].permissions

  const [sortOrder, setSortOrder] = useState<'asc' | 'dsc'>('dsc')
  const [isSearching, setIsSearching] = useState(false)
  const [hasSearched, setHasSearched] = useState(false)
  const [isInitialLoading, setIsInitialLoading] = useState(true)
  const isInitialMount = useRef(true)

  const [searchParams, setSearchParams] = useState({
    text: '',
  })

  const [isFiltersAccordionOpen, setIsFiltersAccordionOpen] = useState(false)
  const [filters, setFilters] = useState({
    checkinMissing: false,
    checkoutMissing: false,
    enableCheckin: undefined as boolean | undefined,
    disableIp: undefined as boolean | undefined,
    teamId: '',
    departmentId: '',
    sortBy: '',
    sortOrder: 'desc',
  })

  const { fetchAllRecord, allUsers, handleUpdateRecord, fetchHistory, history, setAllUsers } = useCheckin()

  const viewUserAccess = permision?.find((perm) => perm.name === 'view:user')
  const viewDepartmentAccess = permision?.find((perm) => perm.name === 'view:department')
  const createUserAcess = permision?.find((perm) => perm.name === 'create:user')

  const adminHr = user?.roles[0].name === 'admin' || user?.roles[0].name === 'hr' || user?.roles[0].name === 'accounts' || user?.roles[0].name === 'msi'
  const isManager = user?.roles[0].name === 'manager'
  const isTeamLead = user?.roles[0].name === 'team'

  // Build URL with search query and filters
  const buildSearchUrl = () => {
    const params = new URLSearchParams()
    
    if (searchParams.text.trim()) {
      params.append('query', searchParams.text.trim())
    }
    
    if (filters.checkinMissing) {
      params.append('checkinMissing', 'true')
    }
    
    if (filters.checkoutMissing) {
      params.append('checkoutMissing', 'true')
    }
    
    if (filters.enableCheckin !== undefined) {
      params.append('enableCheckin', filters.enableCheckin.toString())
    }
    
    if (filters.disableIp !== undefined) {
      params.append('disableIp', filters.disableIp.toString())
    }
    
    if (filters.teamId) {
      params.append('teamId', filters.teamId)
    }
    
    // For Manager, always include their department ID in filters
    if (isManager && user?.department) {
      const deptId = typeof user.department === 'object' && user.department !== null && 'id' in user.department
        ? String(user.department.id)
        : String(user.department)
      if (deptId) {
        params.append('departmentId', deptId)
      }
    } else if (filters.departmentId) {
      params.append('departmentId', filters.departmentId)
    }
    
    if (filters.sortBy) {
      params.append('sortBy', filters.sortBy)
    }
    
    if (filters.sortOrder) {
      params.append('sortOrder', filters.sortOrder)
    }
    
    const queryString = params.toString()
    return queryString ? `/search?${queryString}` : ''
  }

  const url = buildSearchUrl()

  // Filter users based on department only if department is specified in location state
  // Use useMemo to ensure it updates when allUsers changes
  const filterDepartmentUser = useMemo(() => {
    const filtered = department ? allUsers.filter((useer) => useer.department?.name === department) : allUsers
    return filtered
  }, [allUsers, department])

  useEffect(() => {
    // Skip on initial mount - let the mount useEffect handle it
    if (isInitialMount.current) {
      return
    }
    
    // Only fetch all users if search text is empty AND user hasn't performed a search
    // This prevents automatic fetch after search completes
    // IMPORTANT: Don't fetch if search is currently active (hasSearched && searchParams.text)
    // IMPORTANT: Don't fetch if filters are applied (hasSearched will be true when filters are applied)
    if (hasSearched) {
      // Search or filters are active, don't interfere
      return
    }
    
    // If search text is cleared (empty), show loader and fetch all users
    if (searchParams.text === '' && !hasSearched) {
      const fetchAllUsers = async () => {
        setIsSearching(true)
        try {
          if (adminHr) {
            await fetchAllRecord('/users')
          } else if (isManager) {
            // Manager: Use /users/search with departmentId to get all users from their department
            const managerDeptId = isManager && user?.department
              ? (typeof user.department === 'object' && user.department !== null && 'id' in user.department
                  ? String(user.department.id)
                  : String(user.department))
              : ''
            if (managerDeptId) {
              await fetchAllRecord(`/users/search?departmentId=${managerDeptId}`)
            }
          } else if (isTeamLead) {
            // Team Lead: Use /users/search with empty query to get all users from their teams
            await fetchAllRecord('/users/search')
          }
        } finally {
          setIsSearching(false)
        }
      }
      fetchAllUsers()
    }
  }, [searchParams.text, adminHr, user?.roles, hasSearched])

  const handleSearch = async (event?: any) => {
    if (event) {
      event.preventDefault()
    }
    
    // Check if we have search text or filters
    const hasSearchText = searchParams.text.trim()
    const hasFilters = filters.checkinMissing || filters.checkoutMissing || 
                       filters.enableCheckin !== undefined || filters.disableIp !== undefined || 
                       filters.teamId || filters.departmentId
    const hasSorting = filters.sortBy // Sorting alone is allowed
    
    // If only sorting is selected (no search, no filters), allow it
    if (!hasSearchText && !hasFilters && hasSorting) {
      // Apply sorting to all users
      setIsSearching(true)
      setHasSearched(true) // Mark as searched so filtered results are used
      try {
        if (adminHr) {
          await fetchAllRecord(`/users${url}`)
        } else if (isManager || isTeamLead) {
          // Manager and Team Lead: Use /users/search (backend will filter by role)
          await fetchAllRecord(`/users${url}`)
        }
      } finally {
        setIsSearching(false)
      }
      return
    }
    
    if (!hasSearchText && !hasFilters && !hasSorting) {
      // If search is empty and no filters and no sorting, reset to show all users
      setIsSearching(true)
      setHasSearched(false)
      try {
        if (adminHr) {
          await fetchAllRecord('/users')
        } else if (isManager) {
          // Manager: Use /users/search with departmentId to get all users from their department
          const managerDeptId = isManager && user?.department
            ? (typeof user.department === 'object' && user.department !== null && 'id' in user.department
                ? String(user.department.id)
                : String(user.department))
            : ''
          if (managerDeptId) {
            await fetchAllRecord(`/users/search?departmentId=${managerDeptId}`)
          }
        } else if (isTeamLead) {
          // Team Lead: Use /users/search with empty query to get all users from their teams
          await fetchAllRecord('/users/search')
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
      } else if (isManager || isTeamLead) {
        // Manager and Team Lead: Use /users/search (backend will filter by role automatically)
        await fetchAllRecord(`/users${url}`)
      }
    } finally {
      setIsSearching(false)
    }
  }

  const handleApplyFilters = () => {
    handleSearch()
  }


  const handleResetFilters = async () => {
    // For Manager, always keep their department fixed
    const managerDeptId = isManager && user?.department
      ? (typeof user.department === 'object' && user.department !== null && 'id' in user.department
          ? String(user.department.id)
          : String(user.department))
      : ''
    
    setFilters({
      checkinMissing: false,
      checkoutMissing: false,
      enableCheckin: undefined,
      disableIp: undefined,
      teamId: '',
      departmentId: managerDeptId, // Keep Manager's department fixed
      sortBy: '',
      sortOrder: 'desc',
    })
    // Reset search state and fetch all users with loader
    setIsSearching(true)
    setHasSearched(false)
    try {
      if (adminHr) {
        await fetchAllRecord('/users')
      } else if (isManager) {
        // Manager: Use /users/search with departmentId to get all users from their department
        const managerDeptId = isManager && user?.department
          ? (typeof user.department === 'object' && user.department !== null && 'id' in user.department
              ? String(user.department.id)
              : String(user.department))
          : ''
        if (managerDeptId) {
          await fetchAllRecord(`/users/search?departmentId=${managerDeptId}`)
        }
      } else if (isTeamLead) {
        // Team Lead: Use /users/search with empty query to get all users from their teams
        await fetchAllRecord('/users/search')
      }
    } finally {
      setIsSearching(false)
    }
  }

  // Fetch departments and teams on mount for filters
  useEffect(() => {
    if (adminHr) {
      // Admin/HR/Accounts: Fetch all departments and teams
      fetchAllDepartments('departments')
      fetchAllTeam('teams')
    } else if (isManager) {
      // Manager: Fetch departments (will be filtered to their dept) and their teams
      fetchAllDepartments('departments')
      fetchAllTeam('teams')
      // Auto-set Manager's department in filters (fix it)
      if (user?.department) {
        const deptId = typeof user.department === 'object' && user.department !== null && 'id' in user.department
          ? user.department.id
          : user.department
        if (deptId && !filters.departmentId) {
          setFilters((prev) => ({
            ...prev,
            departmentId: String(deptId),
          }))
        }
      }
    }
  }, [adminHr, isManager, user?.department])

  // Remove this useEffect - it's causing unwanted refetches
  // Filters should only trigger search when "Apply Filters" is clicked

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
          await fetchAllRecord(`/users${url}`)
        } else if (isManager || isTeamLead) {
          await fetchAllRecord(`/users${url}`)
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
          await fetchAllRecord(`/users${url}`)
        } else if (isManager || isTeamLead) {
          await fetchAllRecord(`/users${url}`)
        }
      }
    }
  }

  useEffect(() => {
    // Initial data fetch on component mount - only once
    if (isInitialMount.current) {
      setIsInitialLoading(true)
      const loadInitialData = async () => {
        // Don't fetch if user is not authenticated
        if (!user) {
          setIsInitialLoading(false)
          isInitialMount.current = false
          return
        }
        
        try {
          if (adminHr) {
            await fetchAllRecord('/users')
            // Fetch departments and teams for filters
            await fetchAllDepartments('departments')
            await fetchAllTeam('teams')
          } else if (isManager) {
            // Manager: Use /users/search with departmentId to get all users from their department
            const managerDeptId = isManager && user?.department
              ? (typeof user.department === 'object' && user.department !== null && 'id' in user.department
                  ? String(user.department.id)
                  : String(user.department))
              : ''
            if (managerDeptId) {
              await fetchAllRecord(`/users/search?departmentId=${managerDeptId}`)
            }
            await fetchAllDepartments('/departments')
            await fetchAllTeam('teams')
          } else if (isTeamLead) {
            // Team Lead: Use /users/search with empty query to get all users from their teams
            await fetchAllRecord('/users/search')
            await fetchAllDepartments('departments')
            await fetchAllTeam('teams')
          }
          
          // Fixed condition: check if user role is 'manager' OR 'hr'
          if (user?.roles[0]?.name === 'manager' || user?.roles[0]?.name === 'hr') {
            await fetchHistory('/attendence/history')
          }
        } finally {
          setIsInitialLoading(false)
          isInitialMount.current = false
        }
      }
      loadInitialData()
    }
  }, [user]) // Run when user changes

  // Filter out admins from allUsers
  const employeesUser = useMemo(() => {
    return filterDepartmentUser?.filter((user) => {
      if (!user.roles) return true
      if (!Array.isArray(user.roles)) return true
      
      // Check if user has admin role (case-insensitive)
      return !user.roles.some((role: any) => {
        const roleName = role?.name || role?.role?.name || role
        return String(roleName).toLowerCase() === 'admin'
      })
    }) || []
  }, [filterDepartmentUser])
  
  // When search/filters are active (hasSearched), use filterDepartmentUser (which contains search/filter results)
  // But still filter out admins since API might return them
  // When no search/filters, use employeesUser (already filtered to exclude admins)
  const rolee = useMemo(() => {
    if (hasSearched) {
      const filtered = filterDepartmentUser?.filter((user) => {
        // Check if roles exist and is an array
        if (!user.roles) {
          return true // Include users without roles
        }
        
        if (!Array.isArray(user.roles)) {
          return true // Include users with non-array roles
        }
        
        // Check if user has admin role (case-insensitive)
        const hasAdminRole = user.roles.some((role: any) => {
          const roleName = role?.name || role?.role?.name || role
          return String(roleName).toLowerCase() === 'admin'
        })
        
        return !hasAdminRole
      }) || []
      
      return filtered
    } else {
      return employeesUser
    }
  }, [hasSearched, filterDepartmentUser, employeesUser])

  // Manager and Team Lead: Use search results (already filtered by backend)
  // Admin/HR/Accounts: Use allUsers
  const usersTableData = useMemo(() => {
    if (isManager || isTeamLead) return rolee // Manager and Team Lead: Use search results (already filtered by backend)
    if (['admin', 'hr', 'accounts', 'msi'].includes(user?.roles[0]?.name ?? '')) return rolee
    return []
  }, [user?.roles, rolee, isManager, isTeamLead])

  const employeeUserFilteredData = useMemo(() => {
    if (!usersTableData || usersTableData.length === 0) {
      return []
    }
    
    return usersTableData.map((employee: any) => {
      // Get today's date in YYYY-MM-DD format for comparison
      const today = new Date().toISOString().split('T')[0]

      // Use check_in_time and check_out_time directly from employee object if they exist
      // The API returns these fields directly on the user object
      const checkInTime = employee.check_in_time
      const checkOutTime = employee.check_out_time
      
      // Check if check_in_time is from today
      const isToday = checkInTime ? new Date(checkInTime).toISOString().split('T')[0] === today : false
      
      // Use employee's check_in_time and check_out_time if they exist and are from today
      // Otherwise, fallback to attendance history
      let checkinValue = '-'
      let checkoutValue = '-'
      
      if (isToday && checkInTime) {
        checkinValue = formatTimeFromTimestamp(checkInTime)
      } else {
        // Fallback to attendance history if available
        const todayAttendance = history?.attendanceHistory?.find(
          (a: any) => a.user_id === employee?.id && new Date(a.check_in_time).toISOString().split('T')[0] === today,
        )
        if (todayAttendance?.check_in_time) {
          checkinValue = formatTimeFromTimestamp(todayAttendance.check_in_time)
        }
      }
      
      if (isToday && checkOutTime) {
        checkoutValue = formatTimeFromTimestamp(checkOutTime)
      } else {
        // Fallback to attendance history if available
        const todayAttendance = history?.attendanceHistory?.find(
          (a: any) => a.user_id === employee?.id && new Date(a.check_in_time).toISOString().split('T')[0] === today,
        )
        if (todayAttendance?.check_out_time) {
          checkoutValue = formatTimeFromTimestamp(todayAttendance.check_out_time)
        }
      }

      return {
        id: employee?.id,
        employeeId: employee.employee_id,
        firstName: employee.first_name,
        lastName: employee.last_name,
        cnicNumber: employee.cnic_number,
        Checkin: checkinValue,
        Checkout: checkoutValue,
        email: employee.email,
        designation: employee.designation,
        department: employee.department?.name || employee.department?.[0]?.name || user?.department?.name,
        teams: employee.teams?.name,
        joiningDate: employee.joining_date ? dateFormat(employee.joining_date) : null,
        lastDate: employee.last_date ? dateFormat(employee.last_date) : null,
        employeeStatus: employee.employee_status,
        isCheckInEnabled: Boolean(employee.is_check_in_enabled),
        disableIp: Boolean(employee.disable_ip_restriction),
      }
    })
  }, [usersTableData, history, user?.department?.name])

  const activeEmployees = employeeUserFilteredData.filter((activeUsers) => employeeStatus?.includes(activeUsers?.employeeStatus))
  const activeEmployessDepartment = activeEmployees.filter((employe) => employe.department === deptValue)

  // If backend sorting is applied (hasSearched and sortBy in filters), use data as-is from backend
  // Otherwise, apply frontend sorting by employeeId using the "Sorting" button
  const isBackendSortingActive = hasSearched && filters.sortBy
  
  // Separate useMemo for backend sorted data (doesn't depend on sortOrder)
  const backendSortedData = useMemo(() => {
    if (isBackendSortingActive) {
      return deptValue ? activeEmployessDepartment : activeEmployees
    }
    return null
  }, [isBackendSortingActive, deptValue, activeEmployessDepartment, activeEmployees])
  
  // Separate useMemo for frontend sorted data (depends on sortOrder)
  const frontendSortedData = useMemo(() => {
    if (!isBackendSortingActive) {
      return Sorting({ sortOrder, data: deptValue ? activeEmployessDepartment : activeEmployees })
    }
    return null
  }, [isBackendSortingActive, sortOrder, deptValue, activeEmployessDepartment, activeEmployees])
  
  // Final sorted employees - use backend sorted if available, otherwise frontend sorted
  const sortedEmployees = backendSortedData !== null ? backendSortedData : frontendSortedData

  // Calculate user statistics
  // Total counts from allUsers (DB total, independent of search/filter)
  const totalStats = useMemo(() => {
    // Get all users from DB (excluding admins)
    const allEmployees = allUsers?.filter(
      (user) => Array.isArray(user.roles) && !user.roles.some((role) => role.name == 'admin'),
    ) || []

    const totalUsers = allEmployees.length
    const activeUsers = allEmployees.filter((user) => {
      const status = user.employee_status
      return ['Probation', 'Permanent'].includes(status)
    }).length
    const inactiveUsers = allEmployees.filter((user) => {
      const status = user.employee_status
      return ['Resigned', 'Terminated'].includes(status)
    }).length

    return {
      totalUsers,
      activeUsers,
      inactiveUsers,
    }
  }, [allUsers])

  // Current view count (changes with search/filter)
  const currentViewCount = sortedEmployees?.length || 0

  const userStats = {
    ...totalStats,
    currentViewCount,
  }

  const toggleSortOrder = () => {
    // If backend sorting is active, disable it first and reset to all users
    if (hasSearched && filters.sortBy) {
      // Clear backend sorting filters
      setFilters((prev) => ({
        ...prev,
        sortBy: '',
        sortOrder: 'desc',
      }))
      // Reset to show all users without backend sorting
      setHasSearched(false)
      if (adminHr) {
        fetchAllRecord('/users')
      } else if (user?.roles[0].name === 'manager') {
        // Manager: Use /users/search with departmentId to get all users from their department
        const managerDeptId = user?.department
          ? (typeof user.department === 'object' && user.department !== null && 'id' in user.department
              ? String(user.department.id)
              : String(user.department))
          : ''
        if (managerDeptId) {
          fetchAllRecord(`/users/search?departmentId=${managerDeptId}`)
        }
      }
    }
    // Toggle frontend sort order (by employeeId)
    setSortOrder((prev) => (prev === 'asc' ? 'dsc' : 'asc'))
  }
  const handleCreateUser = () => {
    deptValue ? navigate('/users/create-user') : navigate('create-user')
  }

  const isActiveUsersPage = !inActiveUserPath

  return (
    <div className='min-h-auto bg-slate-100'>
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

          {/* Advance Filters Accordion */}
          {(adminHr || isManager) && (
            <section className='rounded-2xl border border-slate-200/70 bg-white/85 shadow-sm backdrop-blur transition-all duration-200 hover:border-slate-300'>
              <div 
                className='flex cursor-pointer items-center justify-between px-4 py-3 transition-colors duration-200 hover:bg-slate-50/50'
                onClick={() => setIsFiltersAccordionOpen(!isFiltersAccordionOpen)}
              >
                <div className='flex items-center gap-3'>
                  <div className={`transition-transform duration-200 ${isFiltersAccordionOpen ? 'rotate-180' : ''}`}>
                    {isFiltersAccordionOpen ? <ChevronUp size={16} className='text-slate-600' /> : <ChevronDown size={16} className='text-slate-600' />}
                  </div>
                  <h2 className='text-base font-semibold text-slate-900'>Advance Filters</h2>
                </div>
              </div>
              
              {isFiltersAccordionOpen && (
                <div className='border-t border-slate-200/70 px-4 py-3'>
                  <AdvanceFilters
                    filters={filters}
                    onFiltersChange={setFilters}
                    onApply={handleApplyFilters}
                    onReset={handleResetFilters}
                    departments={departments || []}
                    teams={team || []}
                    userRole={user?.roles[0]?.name}
                    userDepartment={user?.department?.name}
                    userTeams={user?.teams ? (Array.isArray(user.teams) ? user.teams : [user.teams]) : []}
                  />
                </div>
              )}
            </section>
          )}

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
                {(user?.roles[0].name === 'admin' || user?.roles[0].name === 'hr' || user?.roles[0].name === 'accounts' || user?.roles[0].name === 'msi') && (
                  <div className='w-full sm:w-auto'>
                    <Search searchParams={searchParams} setSearchParams={setSearchParams} handleSearch={handleSearch} />
                  </div>
                )}
                <Button 
                  className='text-xs sm:text-sm' 
                  shadow='sm' 
                  size='xs' 
                  onClick={toggleSortOrder}
                  disabled={hasSearched && filters.sortBy} // Disable if backend sorting is active
                  title={hasSearched && filters.sortBy ? 'Clear backend sorting first to use this button' : 'Sort by Employee ID'}
                >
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
                    {isInitialLoading ? 'Loading users...' : hasSearched ? 'Searching...' : 'Loading all users...'}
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
