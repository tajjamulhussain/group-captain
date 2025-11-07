import { useCheckin } from '@src/hooks/useCheckin'
import { dateFormat } from '@src/components/functions/functions'
import dp from '@src/assets/images/profile pic.webp'

const getTenure = (joiningDate?: string | null) => {
  if (!joiningDate) return '—'

  const start = new Date(joiningDate)
  if (Number.isNaN(start.getTime())) return '—'

  const now = new Date()
  const diffInMonths = (now.getFullYear() - start.getFullYear()) * 12 + (now.getMonth() - start.getMonth())
  const years = Math.floor(diffInMonths / 12)
  const months = diffInMonths % 12

  if (years <= 0 && months <= 0) return 'Joined this month'
  if (years <= 0) return `${months} ${months === 1 ? 'month' : 'months'}`
  if (months === 0) return `${years} ${years === 1 ? 'year' : 'years'}`
  return `${years} ${years === 1 ? 'year' : 'years'} ${months} ${months === 1 ? 'month' : 'months'}`
}

const ProfileHeader = () => {
  const { userData } = useCheckin()

  const profileHighlights = [
    {
      label: 'Corporate ID',
      value: userData?.employee_Id || '—',
    },
    {
      label: 'Primary Team',
      value: userData?.teams?.name || 'Not Assigned',
    },
    {
      label: 'Tenure',
      value: getTenure(userData?.joining_date),
    },
  ]

  const employmentMilestones = [
    {
      label: 'Employment Type',
      value: userData?.employment_type || '—',
    },
    {
      label: 'Employment Status',
      value: userData?.employee_status || '—',
    },
    {
      label: 'Joined',
      value: dateFormat(userData?.joining_date) || '—',
    },
    {
      label: 'Last Working Day',
      value: dateFormat(userData?.last_date) || '—',
    },
  ]

  const badgeItems = [
    userData?.designation && { label: userData?.designation, tone: 'bg-white/15 text-white' },
    userData?.department?.name && { label: userData?.department?.name, tone: 'bg-white/10 text-slate-100' },
    userData?.department?.description && { label: userData?.department?.description, tone: 'bg-white/10 text-slate-200' },
  ].filter(Boolean) as { label: string; tone: string }[]

  return (
    <section className='rounded-3xl border border-slate-200/60 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6 text-white shadow-xl shadow-slate-900/20 sm:p-8'>
      <div className='flex flex-col gap-6'>
        {/* Profile Header Section */}
        <div className='flex flex-col gap-6 sm:flex-row sm:items-start'>
          <div className='relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl border-2 border-white/20 shadow-lg sm:h-28 sm:w-28'>
            <img src={userData?.profile_pic || dp} alt='Team member portrait' className='h-full w-full object-cover' />
          </div>

          <div className='flex min-w-0 flex-1 flex-col gap-3'>
            <div>
              <p className='text-xs font-semibold uppercase tracking-wider text-white/60'>Corporate Profile</p>
              <h2 className='mt-1.5 text-2xl font-semibold capitalize text-white sm:text-3xl'>
                {userData?.first_name} {userData?.last_name}
              </h2>
              <p className='mt-1 text-sm text-white/70'>Committed professional advancing Abendsoft&apos;s corporate vision.</p>
            </div>

            {badgeItems.length > 0 && (
              <div className='flex flex-wrap gap-2'>
                {badgeItems.map((badge) => (
                  <span key={badge.label} className={`rounded-full px-3 py-1 text-xs font-medium ${badge.tone}`}>
                    {badge.label}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Info Grid Section */}
        <div className='grid gap-4 border-t border-white/10 pt-6 sm:grid-cols-2 lg:grid-cols-3'>
          {profileHighlights.map((item) => (
            <div key={item.label} className='rounded-xl border border-white/10 bg-white/5 p-4'>
              <p className='text-xs font-semibold uppercase tracking-wider text-white/60'>{item.label}</p>
              <p className='mt-2 break-words text-base font-semibold text-white'>{item.value}</p>
            </div>
          ))}
        </div>

        <div className='grid gap-4 border-t border-white/10 pt-6 sm:grid-cols-2 lg:grid-cols-4'>
          {employmentMilestones.map((item) => (
            <div key={item.label} className='rounded-xl border border-white/10 bg-white/5 p-4'>
              <p className='text-xs font-semibold uppercase tracking-wider text-white/60'>{item.label}</p>
              <p className='mt-2 text-base font-semibold text-white'>{item.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ProfileHeader
