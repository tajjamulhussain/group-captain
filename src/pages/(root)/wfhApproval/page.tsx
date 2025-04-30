import { useAuth } from '@src/hooks'
import { WorkFromHomeTable } from '@src/components/workFromHomeApproval/workFromHomeTable/WorkFromHomeTable'

const Page = () => {
  const { user } = useAuth()

  const hasAccess = user?.roles.some((role) => ['admin', 'team', 'manager', 'hr'].includes(role.name))

  return hasAccess ? <WorkFromHomeTable /> : null
}

export default Page
