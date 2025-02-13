import { createContext } from 'react'
import { teamContextType } from '@src/contexts/teamsContext/teamContextType'

export const TeamContext = createContext<teamContextType>({
  team: [],
  teamMembers: null,
  fetchTeam: async () => {},
  fetchAllTeam: async () => {},
  createTeamApi: async () => {},
  handleUpdateTeam: async () => {},
  handleDeleteTeam: async () => {},
})
