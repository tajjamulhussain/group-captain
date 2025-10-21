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
  }, [user, fetchAllRecord])

  return (
    <div className='space-y-10'>
      <div className='space-y-10'>
        <LeaveCards />
        <CheckInCheckOut />
        <div className='grid grid-cols-12 gap-6'>
          <Celebration />
          <WhosOut />
        </div>
      </div>
      <UserTable />
    </div>
  )
}
