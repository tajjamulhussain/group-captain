import { useContext } from 'react'
import { TeamContext } from '@src/contexts/teamsContext/TeamContext'

export const useTeam = () => {
  const context = useContext(TeamContext)

  if (!context) throw new Error('Expected to be wrapped in a Subscription Provider')

  return context
}
