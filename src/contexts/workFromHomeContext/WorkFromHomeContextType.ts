import { ReactNode } from 'react'

export interface WorkFromHomeDataType {
  id: number
  user_id: number
  start_date: string
  end_date: string
  days_requested: number
  status: string
  reason: string
  status_button: string
  equipment: boolean
  file?: string
  approved_by?: {
    id: number
    first_name: string
    last_name: string
    employee_id: number
  } | null
  rejected_by?: {
    id: number
    first_name: string
    last_name: string
    employee_id: number
  } | null
  created_at: any
  user: {
    employee_id?: number
    employeeId?: number
    first_name?: string
    firstName?: string
    last_name?: string
    lastName?: string
    id: number
  }
}
export interface wfhHistoryPagination {
  total: number
  per_page: number
  current_page?: number
  currentPage?: number
  last_page?: number
  lastPage?: number
  first_page: number
}
export interface WorkFromHomeContextType {
  wfhHistory: WorkFromHomeDataType[]
  workFromHome: WorkFromHomeDataType[]
  pagination: wfhHistoryPagination | null
  userHistory: WorkFromHomeDataType[]
  fetchSingleUsersRecords: (endpoint: string, data?: any) => void
  handleAddRecord: (endpoint: string, data?: any) => void
  fetchSingleRecord: (endpoint: string, data?: any) => void
  handleUpdateRecord: (endpoint: string, data?: any) => void
  fetchAllRecord: (endpoint: string) => void
}

export interface WorkFromHomeProviderProps {
  children: ReactNode
}
