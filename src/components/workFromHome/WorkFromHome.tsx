import { useEffect, useMemo } from 'react'
import { useAuth } from '@src/hooks'
import { WorkFromHomeForm } from './workFromHomeForm/WorkFromHomeForm'
import { WorkFromHomeStatus } from './workFromHomeStatus/WorkFromHomeStatus'
import { useWorkFromHome } from '@src/hooks/useWorkFromHome'

export const WorkFromHome = () => {
  const { user } = useAuth()
  const { fetchSingleRecord, workFromHome } = useWorkFromHome()

  useEffect(() => {
    fetchSingleRecord(`work-from-home/my-work-from-home`)
  }, [])

  const handleWfhData = () => {
    fetchSingleRecord(`work-from-home/my-work-from-home`)
  }

  // Calculate WFH statistics
  const wfhStats = useMemo(() => {
    const approvedWfh = Array.isArray(workFromHome)
      ? workFromHome.filter((wfh) => {
          const status = String(wfh.status || '').toLowerCase()
          return status === 'approved' || status === 'accept'
        })
      : []

    const pendingWfh = Array.isArray(workFromHome)
      ? workFromHome.filter((wfh) => {
          const status = String(wfh.status || '').toLowerCase()
          return status === 'pending' || status === 'new'
        })
      : []

    const rejectedWfh = Array.isArray(workFromHome)
      ? workFromHome.filter((wfh) => {
          const status = String(wfh.status || '').toLowerCase()
          return status === 'rejected' || status === 'reject'
        })
      : []

    return {
      total: workFromHome?.length || 0,
      approved: approvedWfh.length,
      pending: pendingWfh.length,
      rejected: rejectedWfh.length,
    }
  }, [workFromHome])

  return (
    <div className='min-h-screen bg-slate-100'>
      <div className='mx-auto flex max-w-7xl flex-col gap-8 px-4 pb-16 pt-10 sm:px-6 lg:px-8'>
        {/* Header Section with Stats */}
        <section className='overflow-hidden rounded-3xl border border-slate-200/60 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8 shadow-xl shadow-slate-900/20 sm:p-10'>
          <div className='flex flex-col gap-6 text-white lg:flex-row lg:items-center lg:justify-between'>
            <div className='space-y-3'>
              <p className='text-xs font-semibold uppercase tracking-[0.4em] text-slate-200/80'>Work From Home</p>
              <h1 className='text-3xl font-semibold sm:text-4xl'>Apply for Work From Home</h1>
              <p className='max-w-2xl text-sm text-slate-100/80'>
                Submit work from home requests, track your WFH history, and manage your remote work applications.
              </p>
            </div>
            <div className='flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6'>
              <div className='flex min-w-[160px] flex-col items-center rounded-2xl border border-white/10 bg-white/10 px-6 py-5 text-center backdrop-blur'>
                <p className='text-[11px] font-semibold uppercase tracking-[0.35em] text-slate-200/70'>Total Requests</p>
                <p className='mt-2 text-3xl font-semibold tracking-tight'>{wfhStats.total.toString().padStart(2, '0')}</p>
              </div>
              <div className='flex min-w-[160px] flex-col items-center rounded-2xl border border-white/10 bg-white/10 px-6 py-5 text-center backdrop-blur'>
                <p className='text-[11px] font-semibold uppercase tracking-[0.35em] text-slate-200/70'>Pending</p>
                <p className='mt-2 text-3xl font-semibold tracking-tight text-amber-200'>{wfhStats.pending.toString().padStart(2, '0')}</p>
              </div>
              <div className='flex min-w-[160px] flex-col items-center rounded-2xl border border-white/10 bg-white/10 px-6 py-5 text-center backdrop-blur'>
                <p className='text-[11px] font-semibold uppercase tracking-[0.35em] text-slate-200/70'>Approved</p>
                <p className='mt-2 text-3xl font-semibold tracking-tight text-emerald-200'>{wfhStats.approved.toString().padStart(2, '0')}</p>
              </div>
            </div>
          </div>
        </section>

        {/* WFH Form Section */}
        <section className='relative z-0 rounded-3xl border border-slate-200/70 bg-white/85 px-6 py-6 shadow-sm backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-lg sm:px-8 sm:py-8'>
          <div className='mb-6'>
            <p className='text-xs font-semibold uppercase tracking-[0.3em] text-slate-500'>New Request</p>
            <h2 className='mt-1 text-2xl font-semibold text-slate-900'>Work From Home Application Form</h2>
          </div>
          <WorkFromHomeForm handleWfhData={handleWfhData} />
        </section>

        {/* WFH Status Section */}
        <section className='rounded-3xl border border-slate-200/70 bg-white/85 px-6 py-6 shadow-sm backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-lg sm:px-8 sm:py-8'>
          <div className='mb-6'>
            <p className='text-xs font-semibold uppercase tracking-[0.3em] text-slate-500'>History</p>
            <h2 className='mt-1 text-2xl font-semibold text-slate-900'>WFH Status & History</h2>
          </div>
          <WorkFromHomeStatus />
        </section>
      </div>
    </div>
  )
}
