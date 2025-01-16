import { useAuth } from '@src/hooks'
import { Dashboard } from '@src/components/dashboard/Dashboard'
// import { Dashboard } from '@src/components/dashboard/Dashboard'
import { Users } from '@src/components/user/User'

export default function HomePage() {
  const { authenticatedUser } = useAuth()
  return (
    <>
      {authenticatedUser.role === 'employee' ?
        <Users />
      : authenticatedUser.role === 'admin' ?
        <>
          <Dashboard />
          {/* <h1>dashboard</h1> */}
        </>
      : null}
    </>
  )
}
