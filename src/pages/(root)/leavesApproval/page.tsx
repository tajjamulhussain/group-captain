import { useAuth } from '@src/hooks'
import { LeaveTable } from '@src/components/admin/leaveTable/LeaveTable'

export const meta = {}

const page = () => {
  const { user } = useAuth()

  const adminRole = !!user?.roles.find((rol) => rol.name === 'admin')
  const teamLeadRole = !!user?.roles.find((rol) => rol.name === 'team')

  return <>{(adminRole || teamLeadRole) && <LeaveTable />}</>
}

export default page
