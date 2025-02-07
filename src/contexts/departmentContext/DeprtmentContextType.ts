import { ReactNode } from 'react'

export interface departmentType {
  id: number
  name: string
  description: string
  employees: any
  no_of_users: number
}
export interface singleDepartmentType {}
export interface departmentContextType {
  departments: departmentType[]
  singleDepartment: departmentType | null
  createDepartment: (endpoint: string, data: any) => void
  fetchDepartments: (endpoint: string) => void
  handleUpdateDepartment: (endpoint: string, data?: any) => void
  fetchAllDepartments: (endpoint: string) => void
  handleDeleteDepartment: (id: any) => void
}

export interface departmentProviderProps {
  children: ReactNode
}
