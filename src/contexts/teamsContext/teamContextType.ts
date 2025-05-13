import { ReactNode } from 'react'

export interface teamType {
  id?: number
  description?: string
  name: string
  team_lead: string
  manager: string
  department: string
  users: {
    id: number
    first_name: string
    last_name: string
    email: string
    designation: string
    employee_status: string
    department: { id: number; name: string }[]
    roles: any
  }[]
}
interface userType {
  id: number
  department: {
    id: number
    name: string
  }[]
  designation: string
  email: string
  first_name: string
  last_name: string
}
export interface teamMembersType {
  id: number
  description: string
  name: string
  users: userType[]
}
export interface teamContextType {
  team: teamType[]
  teamMembers: teamMembersType | null
  // | teamMembersType[]
  createTeamApi: (endpoint: string, data: any) => void
  fetchTeam: (endpoint: string) => void
  handleUpdateTeam: (endpoint: string, data?: any) => void
  fetchAllTeam: (endpoint: string) => void
  handleDeleteTeam: (id: any) => void
}

export interface teamProviderProps {
  children: ReactNode
}
