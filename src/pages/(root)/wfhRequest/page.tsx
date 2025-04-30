import { useAuth } from '@src/hooks'
import { WorkFromHome } from '@src/components/workFromHome/WorkFromHome'

export const meta = {}

const page = () => {
  const { user } = useAuth()

  const adminRole = user?.roles && !!user?.roles.find((rol) => rol.name === 'admin')

  return <>{adminRole !== true && <WorkFromHome />}</>
}

export default page
