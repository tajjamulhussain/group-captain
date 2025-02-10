import { ReactNode } from 'react'

export interface teamType {
  id?: number
  description?: string
  name: string
  team_lead: string
  manager: string
  department: string
  users: userType[]
}
interface userType {
  id: number
  first_name: string
  last_name: string
  email: string
  is_check_in_enabled: boolean
  profile_pic: null
  phone: ''
  employee_id: number
  designation: ''
  leaveBalance: ''
  department_id: number
  cnic_number: ''
  employee_status: string
  joining_date: string | null
  name: string
  last_date: string | null
}
export interface teamMembersType {
  id: number
  decription: string
  name: string
  users: userType[]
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
