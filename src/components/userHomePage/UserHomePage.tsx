import { useEffect } from 'react'
import 'react-toastify/dist/ReactToastify.css'
import { useAuth } from '@src/hooks'
import { useCheckin } from '@src/hooks/useCheckin'
import { Celebration } from '@src/components/homepage/celebration/celebration'
import { WhosOut } from '@src/components/homepage/whosOut/whosOut'
import { LeaveCards } from '@src/components/leaves/leaveCards/LeaveCards'
import { CheckInCheckOut } from '@src/components/userHomePage/checkInCheckOut/CheckInCheckOut'
import { UserTable } from '@src/components/userHomePage/userTable/UserTable'

export const UserHomePage = () => {
  const { user } = useAuth()
  const { fetchAllRecord } = useCheckin()

  useEffect(() => {
    if (user?.roles.find((rol) => rol.name === 'hr' || rol.name === 'accounts')) {
      fetchAllRecord('users')
    }
  }, [user])

  return (
    <div className='space-y-10'>
      <div className='space-y-10'>
        <LeaveCards />
        <div className='grid grid-cols-12 gap-6'>
          <Celebration className='col-span-12 xl:col-span-6' />
          <WhosOut className='col-span-12 xl:col-span-6' />
        </div>
      </div>
      <section className='rounded-3xl border border-slate-200/70 bg-white/80 px-5 py-5 shadow-sm backdrop-blur'>
        <div className='mb-4 flex items-end justify-between'>
          <h4 className='text-sm font-semibold uppercase tracking-[0.3em] text-slate-500'>Recent Attendance Activity</h4>
          <span className='text-xs font-medium uppercase tracking-[0.2em] text-slate-400'>Synced live</span>
        </div>
        <UserTable />
      </section>
    </div>
  )
}
