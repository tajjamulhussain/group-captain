// import { useEffect } from 'react'
import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useCelebration } from '@src/hooks/useCelebration'
import dp from '@src/assets/images/dpp.webp'
import { cn } from '@src/utils/styles'

interface WhosOutProps {
  className?: string
}

export const WhosOut = ({ className }: WhosOutProps = {}) => {
  const { whosOut, fetchAllWhosOut } = useCelebration()

  useEffect(() => {
    fetchAllWhosOut('leaves/today-tomorrow')
  }, [])

  const todayLeaves = Array.isArray(whosOut?.todayLeaves) ? whosOut.todayLeaves : []
  const tomorrowLeaves = Array.isArray(whosOut?.tomorrowLeaves) ? whosOut.tomorrowLeaves : []

  return (
    <section
      className={cn(
        'rounded-3xl border border-slate-200/70 bg-white/85 px-5 py-5 shadow-sm backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-lg sm:px-6 sm:py-6',
        className,
      )}
    >
      <div className='flex items-center justify-between'>
        <div>
          <p className='text-xs font-semibold uppercase tracking-[0.3em] text-slate-500'>Attendance Snapshot</p>
          <h3 className='mt-1 text-2xl font-semibold text-slate-900'>Who&apos;s Out</h3>
        </div>
        <Link
          to='/calender?view=leaves'
          className='rounded-full border border-slate-200/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-slate-600 transition-colors hover:border-slate-300 hover:text-slate-900'
        >
          See Calendar
        </Link>
      </div>

      <div className='mt-5 space-y-5'>
        <div className='space-y-3'>
          <div className='flex items-center justify-between'>
            <h4 className='text-sm font-semibold uppercase tracking-[0.25em] text-slate-500'>Today</h4>
            <span className='text-sm font-semibold text-slate-900'>{todayLeaves.length}</span>
          </div>
          <div className='flex flex-wrap gap-3.5'>
            {todayLeaves.slice(0, 4).map((todaydata) => (
              <div key={todaydata.id} className='flex flex-col items-center gap-2 rounded-2xl border border-slate-200/70 bg-white/70 px-3 py-2.5 shadow-sm'>
                <img
                  src={todaydata.user.profile_pic ? todaydata.user.profile_pic : dp}
                  alt=''
                  className='h-12 w-12 rounded-xl object-cover'
                />
                <p className='text-xs font-semibold text-slate-700'>
                  {todaydata.user.first_name} {todaydata.user.last_name}
                </p>
              </div>
            ))}
            {todayLeaves.length > 4 && (
              <div className='flex items-center justify-center rounded-2xl border border-dashed border-slate-200/80 px-3.5 py-2.5 text-sm font-semibold text-slate-500'>
                +{todayLeaves.length - 4} more
              </div>
            )}
            {todayLeaves.length === 0 && (
              <div className='rounded-2xl border border-dashed border-slate-200/80 bg-white/60 px-3.5 py-3 text-sm text-slate-500'>
                Everyone&apos;s in today.
              </div>
            )}
          </div>
        </div>

        <div className='space-y-3'>
          <div className='flex items-center justify-between'>
            <h4 className='text-sm font-semibold uppercase tracking-[0.25em] text-slate-500'>Tomorrow</h4>
            <span className='text-sm font-semibold text-slate-900'>{tomorrowLeaves.length}</span>
          </div>
          <div className='flex flex-wrap gap-3.5'>
            {tomorrowLeaves.slice(0, 4).map((tomorrowdata) => (
              <div key={tomorrowdata.id} className='flex flex-col items-center gap-2 rounded-2xl border border-slate-200/70 bg-white/70 px-3 py-2.5 shadow-sm'>
                <img
                  src={tomorrowdata.user?.profile_pic ? tomorrowdata.user?.profile_pic : dp}
                  alt=''
                  className='h-12 w-12 rounded-xl object-cover'
                />
                <p className='text-xs font-semibold text-slate-700'>
                  {tomorrowdata.user.first_name} {tomorrowdata.user.last_name}
                </p>
              </div>
            ))}
            {tomorrowLeaves.length > 4 && (
              <div className='flex items-center justify-center rounded-2xl border border-dashed border-slate-200/80 px-3.5 py-2.5 text-sm font-semibold text-slate-500'>
                +{tomorrowLeaves.length - 4} more
              </div>
            )}
            {tomorrowLeaves.length === 0 && (
              <div className='rounded-2xl border border-dashed border-slate-200/80 bg-white/60 px-3.5 py-3 text-sm text-slate-500'>
                No planned leave tomorrow.
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
