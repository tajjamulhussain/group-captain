import { ReactNode } from 'react'

export interface roleDataType {
  id: number
  name?: string
  status: string
  permissions: {
    id: number
    menu_id: number
    name: string
    type: string
    status: string
  }[]
}

export interface rolesContextType {
  roles: roleDataType[]
  createRoles: (endpoint: string, data: any) => void
  fetchRoles: (endpoint: string) => void
  handleUpdateRoles: (endpoint: string, data?: any) => void
  fetchAllRoles: (endpoint: string) => void
  handleDeleteRoles: (id: any) => void
}

export interface roleProviderProps {
  children: ReactNode
}
