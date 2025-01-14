import { useAuth } from '@src/hooks'
// import { Admin } from '@src/components/admin/Admin'
import { Users } from '@src/components/user/User'

export default function HomePage() {
  const { authenticatedUser } = useAuth()
  return (
    <>
      {authenticatedUser.role === 'employee' ?
        <Users />
      : authenticatedUser.role === 'admin' ?
        <>
          {/* <Admin /> */}
          <h1> dashboard</h1>
        </>
      : null}
    </>
  )
}
