import { useAuth } from '@src/hooks'
import { Leave } from '@src/components/employee/leave/Leave'

export const meta = {}

const page = () => {
  const { user } = useAuth()

  const adminRole = user?.roles && !!user?.roles.find((rol) => rol.name === 'admin')

  return <>{adminRole !== true && <Leave />}</>
}

export default page
