import { useEffect, useMemo } from 'react'
import { useAuth } from '@src/hooks'
import { usePerformance } from '@src/hooks/usePerformance'
import { Card } from '@src/components/card/Card'
import OverallPerformance from '@src/components/progressReport/overallPerformance/OverallPerformance'
import { CheckInCheckOut } from '@src/components/userHomePage/checkInCheckOut/CheckInCheckOut'

export const LeaveCards = () => {
  const { user } = useAuth()
  const { PerformanceRecord, fetchAllPerformanceRecord } = usePerformance()

  useEffect(() => {
    if (user?.id) {
      fetchAllPerformanceRecord(`progress/${user.id}`)
    }
  }, [fetchAllPerformanceRecord, user?.id])

  const leavesSummary = useMemo(() => {
    const casualBalance = Number(user?.casualLeaveBalance || 0)
    const annualBalance = Number(user?.annualLeaveBalance || 0)
    const totalLeaves = 20
    const entitlementCasual = 10
    const entitlementAnnual = 10
    const remainingLeaves = casualBalance + annualBalance
    const usedLeaves = totalLeaves - remainingLeaves

    return {
      totalLeaves,
      usedLeaves: usedLeaves < 0 ? 0 : usedLeaves,
      remainingLeaves: remainingLeaves < 0 ? 0 : remainingLeaves,
      casualBalance,
      annualBalance,
      entitlementCasual,
      entitlementAnnual,
    }
  }, [user?.annualLeaveBalance, user?.casualLeaveBalance])

  return (
    <section className='space-y-8'>
      <div className='grid auto-rows-fr grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3'>
        <Card
          heading='Total Leaves'
          No={leavesSummary.totalLeaves}
          active
          header1='Casual/Sick'
          header2='Annual'
          activeEmployees={leavesSummary.entitlementCasual}
          InActiveEmployees={leavesSummary.entitlementAnnual}
        />
        <Card heading='Used Leaves' No={leavesSummary.usedLeaves} />
        <Card
          heading='Remaining Leaves'
          No={leavesSummary.remainingLeaves}
          active
          header1='Casual/Sick'
          header2='Annual'
          activeEmployees={leavesSummary.casualBalance}
          InActiveEmployees={leavesSummary.annualBalance}
        />
      </div>

      <div className='grid gap-6 lg:grid-cols-2'>
        <CheckInCheckOut />

        <section className='rounded-3xl border border-slate-200/70 bg-white/85 p-6 shadow-sm backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-lg'>
          <div className='space-y-4'>
            <div>
              <p className='text-xs font-semibold uppercase tracking-[0.3em] text-slate-500'>Performance</p>
              <h3 className='mt-1 text-2xl font-semibold text-slate-900'>Average Score</h3>
            </div>
            <div className='flex items-center justify-center'>
              <OverallPerformance score={(PerformanceRecord?.finalScore as number) || 0} />
            </div>
            {!PerformanceRecord?.finalScore && (
              <p className='text-center text-xs font-semibold uppercase tracking-[0.2em] text-slate-400'>No performance data yet</p>
            )}
          </div>
        </section>
      </div>
    </section>
  )
}
