import { useEffect } from 'react'
import { useCheckin } from '@src/hooks/useCheckin'
import { CreateTeam } from '@src/components/team/createTeam/CreateTeam'

const page = () => {
  const { fetchAllRecord } = useCheckin()
  useEffect(() => {
    fetchAllRecord('users')
  }, [])

  return <CreateTeam />
}

export default page
