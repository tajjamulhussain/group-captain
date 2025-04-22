import { ReactNode } from 'react'

export interface WorkFromHomeDataType {
  id: number
  user_id: number
  start_date: string
  end_date: string
  days_requested: number
  status: string
  reason: string
}
export interface WorkFromHomeContextType {
  leaveHistory: WorkFromHomeDataType[]
  workFromHome: WorkFromHomeDataType[]
  handleAddRecord: (endpoint: string, data?: any) => void
  handleUpdateRecord: (endpoint: string, data?: any) => void
  fetchAllLeaveRecord: (endpoint: string) => void
}

export interface WorkFromHomeProviderProps {
  children: ReactNode
}
