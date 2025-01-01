import { ReactNode } from 'react'

export interface CheckinData {
  data: any
}
export interface user {
  email: string
  firstName: string
  lastName: string
  role: string
  isCheckInEnabled: boolean
  id: number
}
export interface CheckinContextType {
  allUsers: user[]
  setAllUsers: React.Dispatch<React.SetStateAction<user[]>>
  handleAddRecord: (endpoint: string) => void
  createUser: (endpoint: string, data: any) => void
  fetchSingleRecord: (endpoint: string) => void
  handleUpdateRecord: (endpoint: string, data: any) => void
  fetchAllRecord: (endpoint: string) => void
  handleDeleteRecord: (id: number) => void
}

export interface CheckinProviderProps {
  children: ReactNode
}
