import { CircularProgressbar, buildStyles } from 'react-circular-progressbar'
import 'react-circular-progressbar/dist/styles.css'
import { useCheckin } from '@src/hooks/useCheckin'
import { RemoteOnsite } from '@src/components/remoteOnsite/RemoteOnsite'

export const WorkFormat = () => {
  const { allUsers } = useCheckin()

  const relevantUsers = allUsers.filter((user) => user.employee_status === 'Permanent' || user.employee_status === 'Probation')

  // Remote employees: disable_ip_restriction is truthy (true, 1, or '1' - can work from anywhere)
  const remoteUsers = relevantUsers.filter((user) => {
    const disableIp = user?.disable_ip_restriction
    // Explicitly check for truthy values that indicate remote work
    return disableIp === true || disableIp === 1 || disableIp === '1'
  })
  // On-site employees: all others (false, 0, '0', null, undefined - must work from office)
  const onSiteUsers = relevantUsers.filter((user) => {
    const disableIp = user?.disable_ip_restriction
    // If not explicitly remote, then on-site
    return !(disableIp === true || disableIp === 1 || disableIp === '1')
  })

  // Calculate percentage for debugging
  const onSitePercentage = relevantUsers.length > 0 ? (onSiteUsers.length / relevantUsers.length) * 100 : 0
  const maxValue = relevantUsers.length || 1
  const currentValue = onSiteUsers.length

  // Debug logging (remove in production if needed)
  if (process.env.NODE_ENV === 'development') {
    console.log('WorkFormat Debug:', {
      totalUsers: allUsers.length,
      relevantUsers: relevantUsers.length,
      remoteUsers: remoteUsers.length,
      onSiteUsers: onSiteUsers.length,
      onSitePercentage: onSitePercentage.toFixed(2) + '%',
      maxValue,
      currentValue,
    })
  }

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
            value={currentValue}
            maxValue={maxValue}
            strokeWidth={12}
            styles={buildStyles({
              pathColor: '#0f766e',
              trailColor: 'rgba(15, 118, 110, 0.12)',
              textColor: 'transparent', // Hide default text
              textSize: '0px', // Hide default text
            })}
          />

          <div className='absolute inset-0 flex flex-col items-center justify-center text-slate-700 pointer-events-none'>
            <span className='text-xs font-semibold uppercase tracking-[0.2em] text-slate-500'>{onSiteUsers.length}</span>
            <span className='text-[11px] font-medium uppercase tracking-[0.25em] text-slate-400'>On-site</span>
          </div>
        </div>

        <RemoteOnsite text1='Remote' text2='On-site' showCount />
      </div>
    </section>
  )
}
