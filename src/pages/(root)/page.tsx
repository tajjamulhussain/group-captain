import { Dashboard } from '@src/components/admin/dashboard/Dashboard'

export const meta = {
  roles: ['manager', 'admin'],
}

export default function HomePage({ permissions }: PageProps) {
  console.log('permissions==>', permissions)
  return (
    <>
      <Dashboard />
    </>
  )
}
