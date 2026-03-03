import { useEffect, useState } from 'react'
import { useAuth } from '@src/hooks'
import { useCheckin } from '@src/hooks/useCheckin'
import { useEmpFeature } from '@src/hooks/useEmpFeature'
import { usePerformance } from '@src/hooks/usePerformance'
import OverallPerformance from '@src/components/progressReport/overallPerformance/OverallPerformance'
import ProfileHeader from '@src/components/userData/profileHeader/ProfileHeader'
import TopButtons from '@src/components/userData/topButtons/TopButtons'
import { UserInformations } from '@src/components/userData/userInformations/UserInformations'

const UserData = () => {
  const { user } = useAuth()

  const { fetchAllPerformanceRecord, PerformanceRecord } = usePerformance()
  const { fetchSingleRecord } = useCheckin()

  const queryParams = new URLSearchParams(window.location.search)
  const id = queryParams.get('id')

  const { fetchEmpFeature } = useEmpFeature()

  // Define role-based access checks
  const userDataAcess = user?.roles.find((rol) => ['admin', 'hr', 'team', 'manager', 'accounts', 'msi'].includes(rol.name))
  const canApplyPerformanceFilter = user?.roles.find((rol) =>
    ['admin', 'hr', 'manager', 'team', 'accounts', 'msi'].includes(rol.name)
  )
  const hasPerformanceScore = typeof PerformanceRecord?.finalScore === 'number'

  // Default to current month and current year
  const now = new Date()
  const [selectedMonth, setSelectedMonth] = useState<string>(
    String(now.getMonth() + 1).padStart(2, '0')
  )
  const [selectedYear, setSelectedYear] = useState<string>(String(now.getFullYear()))

  useEffect(() => {
    if (id) fetchEmpFeature(`employment-history/${id}`)
  }, [id])

  useEffect(() => {
    fetchSingleRecord(`users/${id}`)
  }, [id])

  useEffect(() => {
    if (id) {
      // If user can apply filter, use selected month/year, otherwise use current month
      if (canApplyPerformanceFilter) {
        const params = new URLSearchParams({
          month: selectedMonth,
          year: selectedYear,
        })
        fetchAllPerformanceRecord(`progress/${id}?${params.toString()}`)
      } else {
        // For users without filter permission, just fetch current month performance
        fetchAllPerformanceRecord(`progress/${id}`)
      }
    }
  }, [id, selectedMonth, selectedYear, canApplyPerformanceFilter, fetchAllPerformanceRecord])

  return (
    <div className='min-h-auto bg-slate-100'>
      {userDataAcess && (
        <div className='mx-auto flex max-w-7xl flex-col gap-8 px-4 pb-16 pt-10 sm:px-6 lg:px-8'>
          <div className='flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between'>
            <div className='space-y-2'>
              <p className='text-xs font-semibold uppercase tracking-[0.3em] text-slate-500'>People Operations</p>
              <h1 className='text-3xl font-semibold text-slate-900 sm:text-4xl'>Employee Overview</h1>
              <p className='max-w-2xl text-sm text-slate-600'>A consolidated profile with performance insights, employment milestones, and operational history for this colleague.</p>
            </div>
            <TopButtons />
          </div>

          <div className='grid gap-6 lg:grid-cols-[minmax(0,1.75fr)_minmax(0,1fr)]'>
            <ProfileHeader />
            <section className='flex flex-col rounded-3xl border border-slate-200/60 bg-white p-6 shadow-sm sm:p-8'>
              <div className='mb-6 space-y-4'>
                <div className='flex items-start justify-between'>
                  <div className='space-y-2'>
                    <p className='text-xs font-semibold uppercase tracking-wider text-slate-500'>Employment Performance</p>
                    <h2 className='text-xl font-semibold text-slate-900 sm:text-2xl'>Performance Summary</h2>
                    <p className='text-sm text-slate-600'>Composite score across attendance, leaves, and working hour compliance.</p>
                  </div>
                </div>

                {/* Month/Year Filter - Only visible for admin, HR, manager, team, or accounts */}
                {canApplyPerformanceFilter && (
                  <div className='flex items-center gap-3'>
                    <div className='flex flex-col gap-1'>
                      <label className='text-xs font-semibold uppercase tracking-wider text-slate-500'>Month</label>
                      <select
                        value={selectedMonth}
                        onChange={(e) => setSelectedMonth(e.target.value)}
                        className='rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-slate-400 focus:outline-none'
                      >
                        {Array.from({ length: 12 }, (_, i) => {
                          const month = String(i + 1).padStart(2, '0')
                          const date = new Date(2024, i, 1)
                          return (
                            <option key={month} value={month}>
                              {date.toLocaleString('default', { month: 'long' })}
                            </option>
                          )
                        })}
                      </select>
                    </div>

                    <div className='flex flex-col gap-1'>
                      <label className='text-xs font-semibold uppercase tracking-wider text-slate-500'>Year</label>
                      <select
                        value={selectedYear}
                        onChange={(e) => setSelectedYear(e.target.value)}
                        className='rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-slate-400 focus:outline-none'
                      >
                        {Array.from({ length: 5 }, (_, i) => {
                          const year = now.getFullYear() - 2 + i
                          return (
                            <option key={year} value={year}>
                              {year}
                            </option>
                          )
                        })}
                      </select>
                    </div>
                  </div>
                )}

                {PerformanceRecord?.breakdown?.dateRange && (
                  <p className='text-xs text-slate-500'>
                    Period: <span className='font-medium'>{PerformanceRecord.breakdown.dateRange}</span>
                  </p>
                )}
              </div>

              <div className='flex flex-1 items-center justify-center rounded-2xl border border-slate-200/80 bg-gradient-to-br from-slate-900 to-slate-800 p-8'>
                <OverallPerformance score={Number(hasPerformanceScore ? PerformanceRecord?.finalScore : 0)} />
              </div>

              {!hasPerformanceScore && (
                <p className='mt-4 text-center text-xs text-slate-500'>Performance data will be available after the first evaluation cycle.</p>
              )}

              {/* Performance Breakdown Details - Only visible for admin, HR, manager, team, or accounts */}
              {PerformanceRecord?.breakdown && hasPerformanceScore && canApplyPerformanceFilter && (
                <div className='mt-6 space-y-4 border-t border-slate-200 pt-6'>
                  <h3 className='text-sm font-semibold text-slate-900'>Performance Breakdown</h3>
                  
                  <div className='grid gap-4 sm:grid-cols-2'>
                    {/* Check-in/Checkout Performance */}
                    <div className='rounded-lg border border-slate-200 bg-slate-50 p-4'>
                      <div className='mb-2 flex items-center justify-between'>
                        <span className='text-xs font-semibold text-slate-700'>Check-in/Checkout</span>
                        <span className='text-xs text-slate-500'>{PerformanceRecord.breakdown.checkinCheckout.weight}</span>
                      </div>
                      <p className='mb-2 text-lg font-bold text-slate-900'>{PerformanceRecord.breakdown.checkinCheckout.score}%</p>
                      <div className='space-y-1 text-xs text-slate-600'>
                        <p>Successful Check-ins: {PerformanceRecord.breakdown.checkinCheckout.successfulCheckinsCount}</p>
                        <p>Expected Work Days: {PerformanceRecord.breakdown.checkinCheckout.expectedWorkDays}</p>
                        <p>MSI Tickets: {PerformanceRecord.breakdown.checkinCheckout.msiTicketsCount}</p>
                      </div>
                    </div>

                    {/* Leaves Performance */}
                    <div className='rounded-lg border border-slate-200 bg-slate-50 p-4'>
                      <div className='mb-2 flex items-center justify-between'>
                        <span className='text-xs font-semibold text-slate-700'>Leaves</span>
                        <span className='text-xs text-slate-500'>{PerformanceRecord.breakdown.leaves.weight}</span>
                      </div>
                      <p className='mb-2 text-lg font-bold text-slate-900'>{PerformanceRecord.breakdown.leaves.score}%</p>
                      <div className='space-y-1 text-xs text-slate-600'>
                        <p>Total Leaves: {PerformanceRecord.breakdown.leaves.totalLeaves}</p>
                        <p>Allowed: {PerformanceRecord.breakdown.leaves.allowedLeaves}</p>
                        <p>Excess: {PerformanceRecord.breakdown.leaves.excessLeaves}</p>
                      </div>
                    </div>

                    {/* EOD Performance */}
                    <div className='rounded-lg border border-slate-200 bg-slate-50 p-4'>
                      <div className='mb-2 flex items-center justify-between'>
                        <span className='text-xs font-semibold text-slate-700'>EOD Emails</span>
                        <span className='text-xs text-slate-500'>{PerformanceRecord.breakdown.eod.weight}</span>
                      </div>
                      <p className='mb-2 text-lg font-bold text-slate-900'>{PerformanceRecord.breakdown.eod.score}%</p>
                      <div className='space-y-1 text-xs text-slate-600'>
                        <p>EODs Sent: {PerformanceRecord.breakdown.eod.eodEmailsSent}</p>
                        <p>Actual Work Days: {PerformanceRecord.breakdown.eod.actualWorkDays}</p>
                        <p>Missed: {PerformanceRecord.breakdown.eod.missedEodEmails}</p>
                      </div>
                    </div>

                    {/* Working Hours Performance */}
                    <div className='rounded-lg border border-slate-200 bg-slate-50 p-4'>
                      <div className='mb-2 flex items-center justify-between'>
                        <span className='text-xs font-semibold text-slate-700'>Working Hours</span>
                        <span className='text-xs text-slate-500'>{PerformanceRecord.breakdown.workingHours.weight}</span>
                      </div>
                      <p className='mb-2 text-lg font-bold text-slate-900'>{PerformanceRecord.breakdown.workingHours.score}%</p>
                      <div className='space-y-1 text-xs text-slate-600'>
                        <p>Valid Work Days: {PerformanceRecord.breakdown.workingHours.validWorkDays}</p>
                        <p>Compliant Days: {PerformanceRecord.breakdown.workingHours.compliantDays}</p>
                        <p>Violations: {PerformanceRecord.breakdown.workingHours.workingHoursViolations}</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </section>
          </div>

          <div className='grid gap-6 lg:grid-cols-2'>
            <UserInformations startIndex={0} endIndex={2} width='w-full' />
            <UserInformations startIndex={2} endIndex={4} width='w-full' />
          </div>

          <UserInformations startIndex={4} endIndex={5} width='w-full' />
          <UserInformations startIndex={5} endIndex={6} width='w-full' />
          <UserInformations startIndex={6} endIndex={7} width='w-full' />
          <UserInformations startIndex={7} endIndex={8} width='w-full' />
          <UserInformations startIndex={8} endIndex={9} width='w-full' />
        </div>
      )}
    </div>
  )
}

export default UserData
