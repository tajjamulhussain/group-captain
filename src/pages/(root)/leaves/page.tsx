import { determineRole } from '@src/constants/determineRole'
import { useAuth } from '@src/hooks'
import { LeaveTable } from '@src/components/admin/leaveTable/LeaveTable'
import { Leave } from '@src/components/employee/leave/Leave'

const page = () => {
  const { authenticatedUser } = useAuth()
  const role = determineRole(authenticatedUser.roles || [])

  return (
    <>
      {/* for admin */}

      {(role === 'admin' || role === 'team_lead') && <LeaveTable />}
      {/* for employee leave apply and leave status */}
      {role !== 'admin' && <Leave />}
    </>
  )
}

export default page
