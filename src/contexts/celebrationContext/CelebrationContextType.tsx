import { ReactNode } from 'react'

export interface celebrationDataType {
  id: number
  first_name: string
  last_name: string
  roleId: number[] | string
  email: string
  password: any
  phone: string | null
  designation: string | number
  cnicNumber: string
  profile_pic: string
  department: string | number[]
  employeeStatus: string | any
  dateOfBirth: string | null | any
  joiningDate: string | null | any
  lastDate: string | null | any
  casualLeaveBalance?: number | null
  annualLeaveBalance?: number | null
  addWorkingDays?: string | null
  workFrom?: string | null
  workTo?: string | null
  title?: string | null
  celebrationDate?: string | null
}
export interface whosOutDataType {
  id: number
  user_id: number
  leave_type: string
  start_date: string
  end_date: string
  days_requested: number
  status: string
  reason: string
  status_button: string
  check_in_time?: string
  check_out_time?: string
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

  user: {
    employee_id: number
    first_name: string
    last_name: string
    id: number
    profile_pic: string | null
  }
}
export interface whosOuttype {
  todayLeaves: whosOutDataType[]
  tomorrowLeaves: whosOutDataType[]
}

export interface celebrationContextType {
  celebrations: celebrationDataType[]
  whosOut: whosOuttype
  fetchAllWhosOut: (endpoint: string) => void
  createCelebrations: (endpoint: string, data: any) => void
  handleUpdateCelebrations: (endpoint: string, data?: any) => void
  fetchAllCelebrations: (endpoint: string) => void
  handleDeleteCelebrations: (id: any) => void
}

export interface celebrationsProviderProps {
  children: ReactNode
}
