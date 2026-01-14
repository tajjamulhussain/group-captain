// import { useEffect } from 'react'
import { useEffect } from 'react'
import { Cake, Calendar } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useAuth } from '@src/hooks'
import { useCelebration } from '@src/hooks/useCelebration'
import dp from '@src/assets/images/dpp.webp'
import { cn } from '@src/utils/styles'

interface CelebrationProps {
  className?: string
}

export const Celebration = ({ className }: CelebrationProps = {}) => {
  const { celebrations, fetchAllCelebrations } = useCelebration()
  const { user } = useAuth()
  useEffect(() => {
    fetchAllCelebrations('users/celebration/recent')
  }, [])

  return (
    <section
      className={cn(
        'rounded-3xl border border-slate-200/70 bg-white/85 px-5 py-5 shadow-sm backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-lg sm:px-6 sm:py-6',
        className,
      )}
    >
      <div className='flex items-center justify-between'>
        <div>
          <p className='text-xs font-semibold uppercase tracking-[0.3em] text-slate-500'>Celebrations</p>
          <h3 className='mt-1 text-2xl font-semibold text-slate-900'>Birthdays & Anniversaries</h3>
        </div>
        <Link
          to={`/calender?view=birthdays&month=${new Date().getMonth() + 1}&year=${new Date().getFullYear()}`}
          className='rounded-full border border-slate-200/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-slate-600 transition-colors hover:border-slate-300 hover:text-slate-900'
        >
          View Calendar
        </Link>
      </div>

      <div className='mt-5 space-y-3.5'>
        {celebrations.slice(0, 5).map((celebration, index) => {
          const isAnniversary = celebration.title === 'Anniversary'
          const icon = isAnniversary ? <Calendar size={18} /> : <Cake size={18} />
          const link = user?.roles[0].name === 'admin' ? `users/user-data/?id=${celebration.id}` : undefined

          return (
            <div
              key={`${celebration.id}-${index}`}
              className='flex items-center justify-between gap-4 rounded-2xl border border-slate-200/70 bg-white/70 px-4 py-3.5 shadow-sm transition-all duration-300 hover:border-slate-300 hover:shadow-md'
            >
              <div className='flex items-center gap-4'>
                <div className='h-12 w-12 overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-100'>
                  <img src={celebration?.profile_pic ? celebration?.profile_pic : dp} alt='' className='h-full w-full object-cover' />
                </div>
                <div>
                  <h4 className='text-sm font-semibold text-slate-900'>
                    {link ? <Link to={link}>{celebration.first_name} {celebration.last_name}</Link> : `${celebration.first_name} ${celebration.last_name}`}
                  </h4>
                  <p className='text-xs font-medium uppercase tracking-[0.3em] text-slate-500'>
                    {celebration.celebrationDate} · {celebration.title}
                  </p>
                </div>
              </div>
              <span className={`flex h-10 w-10 items-center justify-center rounded-2xl ${isAnniversary ? 'bg-indigo-100 text-indigo-600' : 'bg-rose-100 text-rose-600'}`}>
                {icon}
              </span>
            </div>
          )
        })}

        {celebrations.length === 0 && (
          <div className='rounded-2xl border border-dashed border-slate-200/80 bg-white/60 px-4 py-5 text-center text-sm text-slate-500'>
            No celebrations scheduled for the next few days.
          </div>
        )}
      </div>
    </section>
  )
}
