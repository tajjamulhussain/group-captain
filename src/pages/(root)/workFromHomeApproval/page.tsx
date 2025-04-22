import { useAuth } from '@src/hooks'
import { LeaveTable } from '@src/components/leavesApproval/leaveTable/LeaveTable'

const Page = () => {
  const { user } = useAuth()

  const hasAccess = user?.roles.some((role) => ['admin', 'team', 'manager', 'hr'].includes(role.name))

  return hasAccess ? <LeaveTable /> : null
}

export default Page
