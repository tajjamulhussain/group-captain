import { useMemo } from 'react'
import { useAuth } from '@src/hooks'
import { WorkFromHomeTable } from '@src/components/workFromHomeApproval/workFromHomeTable/WorkFromHomeTable'
import { useWorkFromHome } from '@src/hooks/useWorkFromHome'

const Page = () => {
  const { user } = useAuth()
  const { wfhHistory } = useWorkFromHome()

  const hasAccess = user?.roles.some((role) => ['admin', 'team', 'manager', 'hr'].includes(role.name))

  // Calculate stats for pending WFH requests
  const wfhStats = useMemo(() => {
    const pendingWfh = Array.isArray(wfhHistory)
      ? wfhHistory.filter((wfh) => {
          const status = String(wfh.status || '').toLowerCase()
          return status === 'pending' || status === 'new'
        })
      : []

    const approvedWfh = Array.isArray(wfhHistory)
      ? wfhHistory.filter((wfh) => {
          const status = String(wfh.status || '').toLowerCase()
          return status === 'approved' || status === 'accept'
        })
      : []

    const rejectedWfh = Array.isArray(wfhHistory)
      ? wfhHistory.filter((wfh) => {
          const status = String(wfh.status || '').toLowerCase()
          return status === 'rejected' || status === 'reject'
        })
      : []

    return {
      pending: pendingWfh.length,
      approved: approvedWfh.length,
      rejected: rejectedWfh.length,
      total: wfhHistory?.length || 0,
    }
  }, [wfhHistory])

  if (!hasAccess) return null

  return (
    <div className='min-h-screen bg-slate-100'>
      <div className='mx-auto flex max-w-7xl flex-col gap-8 px-4 pb-16 pt-10 sm:px-6 lg:px-8'>
        {/* Header Section with Stats */}
        <section className='overflow-hidden rounded-3xl border border-slate-200/60 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8 shadow-xl shadow-slate-900/20 sm:p-10'>
          <div className='flex flex-col gap-6 text-white lg:flex-row lg:items-center lg:justify-between'>
            <div className='space-y-3'>
              <p className='text-xs font-semibold uppercase tracking-[0.4em] text-slate-200/80'>Work From Home</p>
              <h1 className='text-3xl font-semibold sm:text-4xl'>WFH Approval Queue</h1>
              <p className='max-w-2xl text-sm text-slate-100/80'>
                Review and approve pending work from home requests from your team members. Track all WFH applications in one place.
              </p>
            </div>
            <div className='flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6'>
              <div className='flex min-w-[160px] flex-col items-center rounded-2xl border border-white/10 bg-white/10 px-6 py-5 text-center backdrop-blur'>
                <p className='text-[11px] font-semibold uppercase tracking-[0.35em] text-slate-200/70'>Pending</p>
                <p className='mt-2 text-3xl font-semibold tracking-tight text-amber-200'>{wfhStats.pending.toString().padStart(2, '0')}</p>
              </div>
              <div className='flex min-w-[160px] flex-col items-center rounded-2xl border border-white/10 bg-white/10 px-6 py-5 text-center backdrop-blur'>
                <p className='text-[11px] font-semibold uppercase tracking-[0.35em] text-slate-200/70'>Approved</p>
                <p className='mt-2 text-3xl font-semibold tracking-tight text-emerald-200'>{wfhStats.approved.toString().padStart(2, '0')}</p>
              </div>
              <div className='flex min-w-[160px] flex-col items-center rounded-2xl border border-white/10 bg-white/10 px-6 py-5 text-center backdrop-blur'>
                <p className='text-[11px] font-semibold uppercase tracking-[0.35em] text-slate-200/70'>Rejected</p>
                <p className='mt-2 text-3xl font-semibold tracking-tight text-rose-200'>{wfhStats.rejected.toString().padStart(2, '0')}</p>
              </div>
            </div>
          </div>
        </section>

        {/* WFH Approval Table Section */}
        <section className='rounded-3xl border border-slate-200/70 bg-white/85 px-6 py-6 shadow-sm backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-lg sm:px-8 sm:py-8'>
          <div className='mb-6'>
            <p className='text-xs font-semibold uppercase tracking-[0.3em] text-slate-500'>Pending Requests</p>
            <h2 className='mt-1 text-2xl font-semibold text-slate-900'>WFH Approval Queue</h2>
          </div>
          <WorkFromHomeTable />
        </section>
      </div>
    </div>
  )
}

export default Page
