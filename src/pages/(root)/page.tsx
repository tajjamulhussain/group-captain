import { determineRole } from '@src/constants/determineRole'
import { useAuth } from '@src/hooks'
import { Dashboard } from '@src/components/admin/dashboard/Dashboard'
import { Employee } from '@src/components/employee/Employee'

export default function HomePage() {
  const { authenticatedUser } = useAuth()

  const role = determineRole(authenticatedUser.roles || [])
  console.log('roles', role)
  return (
    <>
      {role !== 'admin' && <Employee />}
      {role === 'admin' && <Dashboard />}
    </>
  )
}
//  const a = authenticatedUser.roles?.find((rol) => rol === 'admin')
// console.log('aaaa', a)
// console.log('auth roles', authenticatedUser.roles)
