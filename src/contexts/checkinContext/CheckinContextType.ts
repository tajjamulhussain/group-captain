import { ReactNode } from 'react'

export interface CheckinData {
  data: any
}
export interface user {
  id?: number | any
  email?: string
  firstName?: string
  lastName?: string
  role?: string
  phone?: ''
  designation?: ''
  cnicNumber?: ''
  isCheckInEnabled?: boolean
  profile_pic?: null
}

export interface userDataType {
  user_id: number
  id: number
  check_in_time: string
  check_out_time: string
  status: string
  user: user
}

export interface CheckinContextType {
  allUsers: user[]
  userData: userDataType[]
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
