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

  user: {
    employee_id: number
    first_name: string
    id: number
  }
}
export interface WorkFromHomeContextType {
  wfhHistory: WorkFromHomeDataType[]
  workFromHome: WorkFromHomeDataType[]
  handleAddRecord: (endpoint: string, data?: any) => void
  fetchSingleRecord: (endpoint: string, data?: any) => void
  handleUpdateRecord: (endpoint: string, data?: any) => void
  fetchAllRecord: (endpoint: string) => void
}

export interface WorkFromHomeProviderProps {
  children: ReactNode
}
