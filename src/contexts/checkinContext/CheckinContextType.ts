import { ReactNode } from 'react'

export interface CheckinData {
  data: any
}
export interface user {
  id?: number | any
  employeeId?: number | null
  email?: string
  firstName?: string
  lastName?: string
  role?: string
  phone?: ''
  designation?: ''
  cnicNumber?: ''
  departmentId?: string
  isCheckInEnabled?: boolean
  profile_pic?: null
  joiningDate?: string | null | any
  lastDate?: string | null | any
  employeeStatus?: string
  department?: {
    name?: string
    id?: null | number
  }
  // leave types

  // userId?: any
  // leaveType?: string
  // startDate?: string
  // endDate?: string
  // daysRequested?: number
  // status?: string
  // reason?: string
  // statusButton?: string
}
export interface leaveDataType {
  id?: string
  userId?: any
  leaveType?: string
  startDate?: string
  endDate?: string
  daysRequested?: number
  status?: string
  reason?: string
  statusButton?: string
  user?: {
    employeeId?: number
    firstName?: string
  }
}
export interface userDataType {
  id?: number | null
  employeeId?: number | null
  cnicNumber: string
  password?: any
  departmentId?: any
  firstName: string
  lastName: string
  email: string
  profilePic: string
  phone: null | string
  designation: string | number
  isCheckInEnabled?: boolean | null
  role: string
  employeeStatus?: string | any
  joiningDate?: string | null | any
  lastDate?: string | null | any
}
export interface formDataType {
  firstName: string
  lastName: string
  role: string
  email: string
  password: any
  phone: string | null
  designation: string | number
  cnicNumber: string
  profilePic: string
  departmentId: any
  employeeStatus: string | any
  joiningDate: string | null | any
  lastDate: string | null | any
}

export interface CheckinContextType {
  allUsers: user[]
  leaveData: leaveDataType[]
  userData: userDataType | null
  formData: formDataType
  setFormData: React.Dispatch<React.SetStateAction<formDataType>>
  setAllUsers: React.Dispatch<React.SetStateAction<user[]>>
  handleAddRecord: (endpoint: string) => void
  createUser: (endpoint: string, data: any) => void
  fetchSingleRecord: (endpoint: string) => void
  handleUpdateRecord: (endpoint: string, data?: any) => void
  fetchAllRecord: (endpoint: string) => void
  handleDeleteRecord: (id: any) => void
}

export interface CheckinProviderProps {
  children: ReactNode
}
