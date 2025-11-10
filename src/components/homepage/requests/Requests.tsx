import { BriefcaseMedical, Clock, UserCheck, UserPen } from 'lucide-react'
import { useCheckin } from '@src/hooks/useCheckin'
import { RequestComponent } from '@src/components/homepage/requests/requestComponent/RequestComponent'
import { cn } from '@src/utils/styles'

interface RequestsProps {
  className?: string
  heading?: string
  periodLabel?: string
}

export const Requests = ({ className, heading = 'People Ops Queue', periodLabel = 'Today' }: RequestsProps) => {
  const { allUsers } = useCheckin()

  const today = new Date().toISOString().split('T')[0]

  const usersUpdatedToday = allUsers.filter((user) => {
    if (typeof user.updated_at === 'string') {
      const updatedAtDate = new Date(user.updated_at).toISOString().split('T')[0]
      return updatedAtDate === today
    }
    return false
  })

  const probationCount = allUsers.filter((u) => u.employee_status?.toLowerCase() === 'probation').length
  const permanentCount = allUsers.filter((u) => u.employee_status?.toLowerCase() === 'permanent').length

  return (
    <section
      className={cn(
        'rounded-3xl border border-slate-200/70 bg-white/85 px-5 py-5 shadow-sm backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-lg sm:px-6 sm:py-6',
        className,
      )}
    >
      <div className='flex items-center justify-between'>
        <div>
          <p className='text-xs font-semibold uppercase tracking-[0.3em] text-slate-500'>Requests</p>
          <h3 className='mt-1 text-2xl font-semibold text-slate-900'>{heading}</h3>
        </div>
        <span className='rounded-full bg-slate-900/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-slate-700'>
          {periodLabel}
        </span>
      </div>

      <div className='mt-5 space-y-3.5'>
        <RequestComponent RequestName='Profile Update' count={usersUpdatedToday.length} icon={<UserPen size={18} />} />
        <RequestComponent
          RequestName='Probation Reviews'
          count={probationCount}
          icon={<Clock size={18} />}
          path='/users/status/probation'
        />
        <RequestComponent
          RequestName='Permanent Confirmations'
          count={permanentCount}
          icon={<UserCheck size={18} />}
          path='/users/status/permanent'
        />
        <RequestComponent RequestName='Sick Leave Requests' count='5' icon={<BriefcaseMedical size={18} />} />
      </div>
    </section>
  )
}
