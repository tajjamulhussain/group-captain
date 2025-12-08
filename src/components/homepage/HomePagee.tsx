import { useEffect } from 'react'
import 'react-toastify/dist/ReactToastify.css'
import { useAuth } from '@src/hooks'
import { useCelebration } from '@src/hooks/useCelebration'
import { useCheckin } from '@src/hooks/useCheckin'
import { Celebration } from '@src/components/homepage/celebration/celebration'
import { Header } from '@src/components/homepage/header/Header'
import { Requests } from '@src/components/homepage/requests/Requests'
import { WhosOut } from '@src/components/homepage/whosOut/whosOut'
import { WorkFormat } from '@src/components/homepage/workFormat/WorkFormat'
import { LeaveCards } from '@src/components/leaves/leaveCards/LeaveCards'
import { UserTable } from '@src/components/userHomePage/userTable/UserTable'

interface HomePageProps {
  includeEmployeeWidgets?: boolean
}

export const HomePagee = ({ includeEmployeeWidgets = false }: HomePageProps) => {
  const { fetchAllRecord } = useCheckin()
  const { fetchAllCelebrations, fetchAllWhosOut } = useCelebration()
  const { user } = useAuth()

  useEffect(() => {
    // Only fetch if user is authenticated
    if (!user) {
      return
    }
    fetchAllRecord('users')
    fetchAllCelebrations('users/celebration/recent')
    fetchAllWhosOut('leaves/today-tomorrow')
  }, [user, fetchAllCelebrations, fetchAllRecord, fetchAllWhosOut])

  return (
    <div className='min-h-screen bg-slate-100 pb-16 pt-8 font-primary'>
      <div className='mx-auto flex max-w-7xl flex-col gap-8 px-4 sm:px-6 lg:px-8'>
        <Header />

        <div className='grid auto-rows-fr gap-8 lg:grid-cols-2 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]'>
          <WorkFormat />
          <Requests />
          <Celebration />
          <WhosOut />
        </div>

        {includeEmployeeWidgets && (
          <section className='space-y-6 rounded-3xl border border-slate-200/70 bg-white/85 px-6 py-6 shadow-sm backdrop-blur'>
            <div className='flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between'>
              <div>
                <p className='text-xs font-semibold uppercase tracking-[0.3em] text-slate-500'>HR Personal View</p>
                <h3 className='mt-1 text-2xl font-semibold text-slate-900'>My Attendance & Leave Summary</h3>
              </div>
              <p className='max-w-md text-xs font-medium uppercase tracking-[0.2em] text-slate-400'>Visible only to you</p>
            </div>

            <LeaveCards />

            <section className='rounded-3xl border border-slate-200/70 bg-white/80 px-5 py-5 shadow-sm backdrop-blur'>
              <div className='mb-4 flex items-end justify-between'>
                <h4 className='text-sm font-semibold uppercase tracking-[0.3em] text-slate-500'>Recent Attendance Activity</h4>
                <span className='text-xs font-medium uppercase tracking-[0.2em] text-slate-400'>Synced live</span>
              </div>
              <UserTable header={false} />
            </section>
          </section>
        )}
      </div>
    </div>
  )
}
