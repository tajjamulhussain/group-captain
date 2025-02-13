import { ReactNode } from 'react'

export type employeeType = {
  id: string
  employee_id: string
  first_name: string
  last_name: string
  email: string
  designation: string
  department: string
  is_check_in_enabled: boolean
  cnic_number: string
  phone: string
  joining_date: string
  last_date: string | null
  employee_status: string
}

export interface departmentType {
  id: number
  name: string
  description: string
  employees: employeeType[]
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
