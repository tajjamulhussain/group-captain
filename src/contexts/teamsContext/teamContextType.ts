import { ReactNode } from 'react'

export interface teamType {
  id?: number
  first_name: string
  last_name: string
  team_lead_id?: number
  email: string
  name?: string
  description?: string

  roles: {
    id: number
    name: string
    status: string
  }[]
}

export interface teamMembersType {
  id: number
  first_name: string
  last_name: string
  email: string
}
export interface teamContextType {
  team: teamType[]
  teamMembers: teamMembersType[]
  createTeamApi: (endpoint: string, data: any) => void
  fetchTeam: (endpoint: string) => void
  handleUpdateTeam: (endpoint: string, data?: any) => void
  fetchAllTeam: (endpoint: string) => void
  handleDeleteTeam: (id: any) => void
}

export interface teamProviderProps {
  children: ReactNode
}
