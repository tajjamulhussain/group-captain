import { CircularProgressbar, buildStyles } from 'react-circular-progressbar'
import 'react-circular-progressbar/dist/styles.css'
import { useCheckin } from '@src/hooks/useCheckin'
import { RemoteOnsite } from '@src/components/remoteOnsite/RemoteOnsite'

export const WorkFormat = () => {
  const { allUsers } = useCheckin()

  const relevantUsers = allUsers.filter((user) => user.employee_status === 'Permanent' || user.employee_status === 'Probation')

  // const enabledUsers = relevantUsers.filter((user) => user.disable_ip)
  const disabledUsers = relevantUsers.filter((user) => user?.disable_ip_restriction == false)

  return (
    <section className='relative overflow-hidden rounded-3xl border border-slate-200/70 bg-white/85 px-6 py-5 shadow-sm backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-lg sm:px-7 sm:py-6'>
      <div className='absolute -left-10 top-1/2 h-28 w-28 -translate-y-1/2 rounded-full bg-emerald-100/60 blur-2xl' />
      <div className='relative z-10 space-y-5'>
        <div className='flex flex-col gap-1.5 sm:flex-row sm:items-center sm:justify-between'>
          <div>
            <p className='text-xs font-semibold uppercase tracking-[0.3em] text-slate-500'>Work Arrangement</p>
            <h2 className='mt-1 text-2xl font-semibold text-slate-900'>Remote vs On-site</h2>
          </div>
          <div className='rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-700'>
            Total team members: {relevantUsers.length}
          </div>
        </div>

        <div className='relative mx-auto h-40 w-40'>
          <CircularProgressbar
            value={disabledUsers.length}
            maxValue={relevantUsers.length || 1}
            strokeWidth={12}
            styles={buildStyles({
              pathColor: '#0f766e',
              trailColor: 'rgba(15, 118, 110, 0.12)',
              textColor: '#0f172a',
            })}
          />

          <div className='absolute inset-0 flex flex-col items-center justify-center text-slate-700'>
            <span className='text-xs font-semibold uppercase tracking-[0.2em] text-slate-500'>{disabledUsers.length}</span>
            <span className='text-[11px] font-medium uppercase tracking-[0.25em] text-slate-400'>Remote seats</span>
          </div>
        </div>

        <RemoteOnsite text1='Remote' text2='On-site' showCount />
      </div>
    </section>
  )
}
