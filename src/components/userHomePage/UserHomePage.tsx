import 'react-toastify/dist/ReactToastify.css'
import { LeaveCards } from '@src/components/leaves /leaveCards/LeaveCards'
import { CheckInCheckOut } from '@src/components/userHomePage/checkInCheckOut/CheckInCheckOut'
import { UserTable } from '@src/components/userHomePage/userTable/UserTable'

export const UserHomePage = () => {
  return (
    <div className='space-y-16'>
      <LeaveCards />
      <CheckInCheckOut />
      <div>
        <UserTable />
      </div>
    </div>
  )
}
