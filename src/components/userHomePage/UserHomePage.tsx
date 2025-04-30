import 'react-toastify/dist/ReactToastify.css'
import { LeaveCards } from '@src/components/leaves /leaveCards/LeaveCards'
import { CheckInCheckOut } from '@src/components/userHomePage/checkInCheckOut/CheckInCheckOut'
import { UserTable } from '@src/components/userHomePage/userTable/UserTable'
import { Celebration } from '../homepage/celebration/celebration'
import { WhosOut } from '../homepage/whosOut/whosOut'

export const UserHomePage = () => {
  return (
    <div className='space-y-12'>
      <div className='space-y-6'>
        <LeaveCards />
        <div className='grid grid-cols-12 gap-6'>
          <Celebration />
          <WhosOut />
        </div>
      </div>
      <CheckInCheckOut />
      <UserTable />
    </div>
  )
}
