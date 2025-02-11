import 'react-toastify/dist/ReactToastify.css'
import { CheckInCheckOut } from '@src/components/employee/checkInCheckOut/CheckInCheckOut'
import { LeaveCards } from '@src/components/employee/leave/leaveCards/LeaveCards'
import { UserTable } from '@src/components/userData/userTable/UserTable'

export const Employee = () => {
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
