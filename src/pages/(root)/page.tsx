// import { useEffect } from 'react'
// import { determineRole } from '@src/constants/determineRole'
import { useAuth } from '@src/hooks'
// import { useRoles } from '@src/hooks/useRoles'
import { Dashboard } from '@src/components/admin/dashboard/Dashboard'

// import { Employee } from '@src/components/employee/Employee'

export const meta = {
  roles: ['manager', 'admin'],
}

export default function HomePage({ permissions }: PageProps) {
  const { user } = useAuth()
  console.log('permissions==>', permissions)
  // const { fetchAllRoles, roles } = useRoles()

  // useEffect(() => {
  //   fetchAllRoles('roles')
  // }, [])

  // const role = determineRole(user?.roles || [])
  // console.log('auth user roles', user?.roles)
  // console.log('roles from database>>>>>>>>>>.', roles)
  return (
    <>
      {/* {role !== 'admin' && <Employee />} */}
      {/* {role === 'admin' && <Dashboard />} */}
      <Dashboard />
    </>
  )
}
