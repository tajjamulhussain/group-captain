import { useEffect, useMemo } from 'react'
import { useAuth } from '@src/hooks'
import { useLeave } from '@src/hooks/useLeave'
import { LeaveForm } from '@src/components/leaves/leaveForm/LeaveForm'
import { LeaveStatus } from '@src/components/leaves/leaveStatus/LeaveStatus'

export const Leave = () => {
  const { user } = useAuth()
  const { fetchAllLeaveRecord, myLeaves } = useLeave()

  useEffect(() => {
    fetchAllLeaveRecord(`leaves/my-leaves`)
  }, [])

  const handleLeavesData = () => {
    fetchAllLeaveRecord(`leaves/my-leaves`)
  }

  // Calculate leave statistics
  const leaveStats = useMemo(() => {
    const casualBalance = Number(user?.casualLeaveBalance || 0)
    const annualBalance = Number(user?.annualLeaveBalance || 0)
    const totalBalance = casualBalance + annualBalance

    // Count approved leaves (only approved status)
    const approvedLeaves = Array.isArray(myLeaves)
      ? myLeaves.filter((leave) => {
          const status = String(leave.status || '').toLowerCase()
          return status === 'approved' || status === 'accept'
        })
      : []

    // Calculate total days used from approved leaves
    const usedDays = approvedLeaves.reduce((total, leave) => {
      const days = leave.leave_duration === 0.5 ? 0.5 : Number(leave.days_requested || 0)
      return total + days
    }, 0)

    const remainingBalance = totalBalance - usedDays

    return {
      totalBalance: totalBalance < 0 ? 0 : totalBalance,
      usedDays: usedDays < 0 ? 0 : usedDays,
      remainingBalance: remainingBalance < 0 ? 0 : remainingBalance,
    }
  }, [user?.casualLeaveBalance, user?.annualLeaveBalance, myLeaves])

  return (
    <div className='min-h-screen bg-slate-100'>
      <div className='mx-auto flex max-w-7xl flex-col gap-8 px-4 pb-16 pt-10 sm:px-6 lg:px-8'>
        {/* Header Section with Stats */}
        <section className='overflow-hidden rounded-3xl border border-slate-200/60 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8 shadow-xl shadow-slate-900/20 sm:p-10'>
          <div className='flex flex-col gap-6 text-white lg:flex-row lg:items-center lg:justify-between'>
            <div className='space-y-3'>
              <p className='text-xs font-semibold uppercase tracking-[0.4em] text-slate-200/80'>Leave Management</p>
              <h1 className='text-3xl font-semibold sm:text-4xl'>Apply for Leave</h1>
              <p className='max-w-2xl text-sm text-slate-100/80'>
                Submit leave requests, track your leave balance, and view your leave history all in one place.
              </p>
            </div>
            <div className='flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6'>
              <div className='flex min-w-[160px] flex-col items-center rounded-2xl border border-white/10 bg-white/10 px-6 py-5 text-center backdrop-blur'>
                <p className='text-[11px] font-semibold uppercase tracking-[0.35em] text-slate-200/70'>Total Balance</p>
                <p className='mt-2 text-3xl font-semibold tracking-tight'>{leaveStats.totalBalance.toString().padStart(2, '0')}</p>
              </div>
              <div className='flex min-w-[160px] flex-col items-center rounded-2xl border border-white/10 bg-white/10 px-6 py-5 text-center backdrop-blur'>
                <p className='text-[11px] font-semibold uppercase tracking-[0.35em] text-slate-200/70'>Used Leaves</p>
                <p className='mt-2 text-3xl font-semibold tracking-tight text-amber-200'>
                  {leaveStats.usedDays % 1 === 0 ? leaveStats.usedDays.toString().padStart(2, '0') : leaveStats.usedDays.toFixed(1)}
                </p>
              </div>
              <div className='flex min-w-[160px] flex-col items-center rounded-2xl border border-white/10 bg-white/10 px-6 py-5 text-center backdrop-blur'>
                <p className='text-[11px] font-semibold uppercase tracking-[0.35em] text-slate-200/70'>Remaining</p>
                <p className='mt-2 text-3xl font-semibold tracking-tight text-emerald-200'>
                  {leaveStats.remainingBalance % 1 === 0 ? leaveStats.remainingBalance.toString().padStart(2, '0') : leaveStats.remainingBalance.toFixed(1)}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Leave Form Section */}
        <section className='relative z-0 rounded-3xl border border-slate-200/70 bg-white/85 px-6 py-6 shadow-sm backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-lg sm:px-8 sm:py-8'>
          <div className='mb-6'>
            <p className='text-xs font-semibold uppercase tracking-[0.3em] text-slate-500'>New Request</p>
            <h2 className='mt-1 text-2xl font-semibold text-slate-900'>Leave Application Form</h2>
          </div>
          <LeaveForm handleLeavesData={handleLeavesData} />
        </section>

        {/* Leave Status Section */}
        <section className='rounded-3xl border border-slate-200/70 bg-white/85 px-6 py-6 shadow-sm backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-lg sm:px-8 sm:py-8'>
          <div className='mb-6'>
            <p className='text-xs font-semibold uppercase tracking-[0.3em] text-slate-500'>History</p>
            <h2 className='mt-1 text-2xl font-semibold text-slate-900'>Leave Status & History</h2>
          </div>
          <LeaveStatus />
        </section>
      </div>
    </div>
  )
}
