import { Dashboard } from '@src/components/admin/dashboard/Dashboard'
import { Employee } from '@src/components/employee/Employee'

export const meta = {
  roles: ['manager', 'admin', 'employee', 'team', 'hr', 'accounts'],
}

export default function HomePage({ roles, permissions }: PageProps) {
  const dashboardAcess = roles?.name === 'admin'
  console.log('permisiion', permissions)
  return (
    <>
      {dashboardAcess && <Dashboard />}
      {dashboardAcess === false && <Employee />}
    </>
  )
}
