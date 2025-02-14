import { Dashboard } from '@src/components/admin/dashboard/Dashboard'
import { Employee } from '@src/components/employee/Employee'

export const meta = {
  roles: ['manager', 'admin', 'employee', 'team', 'hr', 'accounts'],
}

export default function HomePage({ roles }: PageProps) {
  const dashboardAcess = roles?.name === 'admin'

  return (
    <>
      {dashboardAcess && <Dashboard />}
      {dashboardAcess === false && <Employee />}
    </>
  )
}
