import { ReactNode } from 'react'

export interface permissionType {
  id: number
  menu_id: number
  name: string
  type: string
  status: string
}
export interface permissionByIdType {
  id: number
  menu_id: number
  name: string
  type: string
  status: string
  menus: {
    id: number
    name: string
    type: string
    status: string
  }
}

export interface permissionContextType {
  permissions: permissionType[]
  permissionById: permissionByIdType | null
  createPermission: (endpoint: string, data: any) => void
  fetchPermission: (endpoint: string) => void
  handleUpdatePermission: (endpoint: string, data?: any) => void
  fetchAllPermissions: (endpoint: string) => void
  handleDeletePermission: (id: any) => void
}

export interface permissionProviderProps {
  children: ReactNode
}
