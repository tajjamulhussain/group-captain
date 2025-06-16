import 'react-toastify/dist/ReactToastify.css'
import { Celebration } from '@src/components/homepage/celebration/celebration'
import { WhosOut } from '@src/components/homepage/whosOut/whosOut'
import { LeaveCards } from '@src/components/leaves123/leaveCards/LeaveCards'
import { CheckInCheckOut } from '@src/components/userHomePage/checkInCheckOut/CheckInCheckOut'
import { UserTable } from '@src/components/userHomePage/userTable/UserTable'

export const UserHomePage = () => {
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
