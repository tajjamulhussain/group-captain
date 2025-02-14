import { ReactNode } from 'react'

export interface CheckinData {
  data: any
}
interface permission {
  id: number
  name: string
}
interface roleType {
  id: number
  name: string
  permissions: permission[]
}
export interface user {
  id: number
  first_name: string
  last_name: string
  email: string
  is_check_in_enabled: boolean
  profile_pic: null
  phone: ''
  employee_id: number
  designation: ''
  leaveBalance: ''
  department_id: number
  cnic_number: ''
  employee_status: string
  joining_date: string | null
  name: string
  last_date: string | null
  department?: {
    id: null | number
    name: string
  }
  roles: roleType[]
  checkInTime: string | null
  checkOutTime: string | null
  departmentId: number
}
export interface departmentType {
  id: number
  name: string
  description?: string
}
export interface userDataType {
  id?: number | null
  employee_id?: number | null
  department_id?: any
  employee_Id?: number | null
  joining_date?: string | null | any
  cnic_number: string
  first_name: string
  last_name: string
  email: string
  profile_pic: string
  phone: null | string
  designation: string | number
  is_check_in_enabled?: boolean | null
  leave_balance: number
  employee_status?: string | any
  last_date?: string | null | any
  department: departmentType
  roles: roleType[]
  password?: any
  role_id: number[]
}
export interface formDataType {
  firstName: string
  lastName: string
  roleId: number[] | string
  email: string
  password: any
  phone: string | null
  designation: string | number
  cnicNumber: string
  profilePic: string
  department: string | number[]
  employeeStatus: string | any
  joiningDate: string | null | any
  lastDate: string | null | any
  teamLeadId?: any
}
interface attendenceHistory {
  id: number
  user_id: number
  check_in_time: string
  check_out_time: string
  status: string
  user: {
    id: number
    employee_id: number
    first_name: string
  }
}
export interface historyType {
  leaveHistory: []
  totalLeavesApplied: number
  attendanceHistory: attendenceHistory[]
}
export interface CheckinContextType {
  allUsers: user[]
  userData: userDataType | null
  formData: formDataType
  userResponse: any
  history: historyType | null
  fetchHistory: (endpoint: string) => void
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
