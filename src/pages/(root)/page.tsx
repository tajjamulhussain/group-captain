import { useEffect } from 'react'
import { determineRole } from '@src/constants/determineRole'
import { useAuth } from '@src/hooks'
import { useRoles } from '@src/hooks/useRoles'
import { Dashboard } from '@src/components/admin/dashboard/Dashboard'
import { Employee } from '@src/components/employee/Employee'

export default function HomePage() {
  const { authenticatedUser } = useAuth()
  const { fetchAllRoles, roles } = useRoles()

  useEffect(() => {
    fetchAllRoles('roles')
  }, [])

  const role = determineRole(authenticatedUser.roles || [])
  console.log('auth user roles', authenticatedUser.roles)
  console.log('roles from database>>>>>>>>>>.', roles)
  return (
    <>
      {role !== 'admin' && <Employee />}
      {role === 'admin' && <Dashboard />}
    </>
  )
}
