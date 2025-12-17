import { useEffect, useMemo } from 'react'
import { useCheckin } from '@src/hooks/useCheckin'
import { tableHeadData } from '@src/pages/(root)/users/data'
import { dateFormat, formatTimeFromTimestamp } from '@src/components/functions/functions'
import { Table } from '@src/components/ui/table/Table'
import { TableHead } from '@src/components/ui/table/TableHead'
import { TableRow } from '@src/components/ui/table/TableRow'
import { toast } from 'react-toastify'

const ProbationUsersPage = () => {
  const { fetchAllRecord, allUsers, handleUpdateRecord, setAllUsers } = useCheckin()

  useEffect(() => {
    fetchAllRecord && fetchAllRecord('/users')
  }, [])

  const probationUsers = useMemo(() => {
    return allUsers?.filter((user: any) => user.employee_status === 'Probation') || []
  }, [allUsers])

  // Calculate stats
  const stats = useMemo(() => {
    const total = probationUsers.length
    const withCheckInEnabled = probationUsers.filter((user: any) => user.is_check_in_enabled).length
    const withIpDisabled = probationUsers.filter((user: any) => {
      const val = user.disable_ip_restriction
      return val === true || val === 1 || val === 'true' || val === '1'
    }).length

    return {
      total,
      withCheckInEnabled,
      withIpDisabled,
    }
  }, [probationUsers])

  // Handle Disable IP toggle change
  const handleDisableCheckboxChange = async (userId: number, checked: boolean) => {
    const boolValue = checked
    
    // Optimistic update - update local state immediately
    if (setAllUsers) {
      setAllUsers((prevUsers: any[]) => {
        const updatedUsers = prevUsers.map((user: any) =>
          user.id === userId ? { ...user, disable_ip_restriction: boolValue } : user
        )
        return [...updatedUsers]
      })
    }
    
    try {
      await handleUpdateRecord(`/users/${userId}`, { disableIpRestriction: boolValue })
      toast.success('IP restriction updated successfully')
    } catch (error: any) {
      // Revert on error - refetch data
      await fetchAllRecord('/users')
      toast.error(error?.response?.data?.message || 'Failed to update IP restriction')
    }
  }

  const tableData = probationUsers.map((employee: any) => {
    // Properly handle disable_ip_restriction - database stores 0/1, convert to boolean
    const disableIpValue = employee.disable_ip_restriction
    // Explicitly check for true values only (handles 0/1, true/false, null/undefined)
    // Only true, 1, 'true', '1' should be true, everything else should be false
    const isDisableIp = disableIpValue === true || disableIpValue === 1 || disableIpValue === 'true' || disableIpValue === '1'
    
    return {
      id: employee.id, // for navigation
      'Employee Id': employee.employee_id,
      'First Name': employee.first_name,
      'Last Name': employee.last_name,
      'Cnic Number': employee.cnic_number || '',
      Checkin: formatTimeFromTimestamp(employee.check_in_time),
      Checkout: formatTimeFromTimestamp(employee.check_out_time),
      Email: employee.email,
      Designation: employee.designation,
      Department: employee.department?.name || '',
      'Team Name': employee.teams?.name || '',
      'Joining Date': dateFormat(employee.joining_date),
      'Last Date': dateFormat(employee.last_date) || '',
      'Employee Status': employee.employee_status,
      'Enable Check In': employee.is_check_in_enabled,
      'Disable IP': isDisableIp, // Pass boolean value for toggle switch
    }
  })

  return (
    <div className='min-h-screen bg-slate-100'>
      <div className='mx-auto flex max-w-7xl flex-col gap-8 px-4 pb-16 pt-10 sm:px-6 lg:px-8'>
        {/* Header Section */}
        <section className='overflow-hidden rounded-3xl border border-slate-200/60 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8 shadow-xl shadow-slate-900/20 sm:p-10'>
          <div className='flex flex-col gap-6 text-white lg:flex-row lg:items-center lg:justify-between'>
            <div className='space-y-3'>
              <p className='text-xs font-semibold uppercase tracking-[0.4em] text-slate-200/80'>People Operations</p>
              <h1 className='text-3xl font-semibold sm:text-4xl'>Probation Employees</h1>
              <p className='max-w-2xl text-sm text-slate-100/80'>
                Manage and monitor employees in their probationary period. Track attendance, check-in status, and IP restrictions for all probation employees.
              </p>
            </div>
            <div className='grid w-full gap-4 sm:grid-cols-3 lg:w-auto'>
              <div className='flex min-w-[160px] flex-col items-center justify-center rounded-2xl border border-white/10 bg-white/10 px-6 py-6 text-center backdrop-blur'>
                <p className='text-xs font-semibold uppercase tracking-[0.35em] text-slate-200/70'>Total Employees</p>
                <p className='mt-2 text-4xl font-semibold tracking-tight'>{stats.total.toString().padStart(2, '0')}</p>
              </div>
              <div className='flex min-w-[160px] flex-col items-center justify-center rounded-2xl border border-white/10 bg-white/10 px-6 py-6 text-center backdrop-blur'>
                <p className='text-xs font-semibold uppercase tracking-[0.35em] text-slate-200/70'>Check-In Enabled</p>
                <p className='mt-2 text-4xl font-semibold tracking-tight'>{stats.withCheckInEnabled.toString().padStart(2, '0')}</p>
              </div>
              <div className='flex min-w-[160px] flex-col items-center justify-center rounded-2xl border border-white/10 bg-white/10 px-6 py-6 text-center backdrop-blur'>
                <p className='text-xs font-semibold uppercase tracking-[0.35em] text-slate-200/70'>IP Disabled</p>
                <p className='mt-2 text-4xl font-semibold tracking-tight'>{stats.withIpDisabled.toString().padStart(2, '0')}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Table Section */}
        <section className='rounded-3xl border border-slate-200/60 bg-white/90 shadow-lg shadow-slate-900/10 backdrop-blur-sm'>
          <header className='flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/60 px-6 py-5'>
            <div>
              <h2 className='text-base font-semibold text-slate-900'>Employee Directory</h2>
              <p className='text-sm text-slate-500'>View and manage all probation employees with their attendance and settings.</p>
            </div>
            <span className='rounded-full bg-slate-900/5 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-slate-600'>
              {stats.total} employees
            </span>
          </header>

          <div className='p-6'>
            <Table>
              <TableHead data={tableHeadData} />
              <TableRow 
                data={tableData} 
                searchQuery={''}
                handleDisableCheckboxChange={handleDisableCheckboxChange}
              />
            </Table>
          </div>
        </section>
      </div>
    </div>
  )
}

export default ProbationUsersPage
