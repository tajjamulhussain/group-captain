// import { useEffect } from 'react'
import { useMemo } from 'react'
import { useCheckin } from '@src/hooks/useCheckin'
import { useLeave } from '@src/hooks/useLeave'
import { Card } from '@src/components/card/Card'

export const Header = () => {
  const { allUsers } = useCheckin()
  const { leaveHistory } = useLeave()

  const stats = useMemo(() => {
    const safeUsers = Array.isArray(allUsers) ? allUsers : []
    const approvedLeaves = Array.isArray(leaveHistory)
      ? leaveHistory.filter((user) => user?.status === 'approved').length
      : 0

    const activeEmployees = safeUsers.filter(
      (user) =>
        (Array.isArray(user.roles) && user.roles.every((role) => role.name !== 'admin') && user.employee_status === 'Probation') ||
        user.employee_status === 'Permanent',
    ).length

    const inactiveEmployees = safeUsers.filter(
      (user) =>
        (Array.isArray(user.roles) && user.roles.every((role) => role.name !== 'admin') && user.employee_status === 'Terminated') ||
        user.employee_status === 'Resigned',
    ).length

    const totalEmployees = activeEmployees + inactiveEmployees

    const currentMonth = new Date().getMonth()
    const currentYear = new Date().getFullYear()

    const newEmployeesThisMonth = safeUsers.filter((employee) => {
      if (!employee.joining_date) return false
      const date = new Date(employee.joining_date)
      return date.getMonth() === currentMonth && date.getFullYear() === currentYear
    }).length

    return {
      activeEmployees,
      inactiveEmployees,
      totalEmployees,
      approvedLeaves,
      newEmployeesThisMonth,
    }
  }, [allUsers, leaveHistory])

  return (
    <section className='space-y-6'>
      <div className='relative overflow-hidden rounded-3xl border border-slate-200/70 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6 text-white shadow-xl shadow-slate-900/20 sm:p-8'>
        <div className='absolute inset-0 opacity-30' style={{ backgroundImage: 'radial-gradient(circle at 15% 15%, rgba(255,255,255,0.2) 0, transparent 55%)' }} />
        <div className='relative z-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between'>
          <div className='space-y-3'>
            <p className='text-xs font-semibold uppercase tracking-[0.3em] text-white/70'>Admin Dashboard</p>
            <h1 className='text-3xl font-semibold sm:text-4xl'>People Operations Overview</h1>
            <p className='max-w-2xl text-sm text-white/70'>
              Monitor headcount, leave pulse, and hiring momentum for Abendsoft&apos;s teams. All metrics refresh as new records
              arrive in real time.
            </p>
          </div>

          <div className='grid gap-3 sm:grid-cols-2'>
            <div className='rounded-2xl border border-white/15 bg-white/15 px-4 py-3 text-left text-sm font-medium text-white/80'>
              <p className='text-[11px] font-semibold uppercase tracking-[0.25em] text-white/60'>Active Employees</p>
              <p className='mt-1 text-2xl font-semibold text-white'>{stats.activeEmployees.toLocaleString()}</p>
            </div>
            <div className='rounded-2xl border border-white/15 bg-white/15 px-4 py-3 text-left text-sm font-medium text-white/80'>
              <p className='text-[11px] font-semibold uppercase tracking-[0.25em] text-white/60'>On Leave Today</p>
              <p className='mt-1 text-2xl font-semibold text-white'>{stats.approvedLeaves.toLocaleString()}</p>
            </div>
          </div>
        </div>
      </div>

      <div className='grid auto-rows-fr grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4'>
        <Card
          No={stats.totalEmployees.toLocaleString()}
          heading='Total Employees'
          active={true}
          header1='Active'
          header2='Inactive'
          activeEmployees={stats.activeEmployees}
          InActiveEmployees={stats.inactiveEmployees}
        />
        <Card No={stats.approvedLeaves} heading='Approved Leaves (Month)' />
        <Card No={stats.newEmployeesThisMonth} heading='New Joinees This Month' />
        <Card No='80%' heading='Happiness Rate' />
      </div>
    </section>
  )
}
