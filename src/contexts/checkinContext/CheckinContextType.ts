import { ReactNode } from 'react'
import { msiDataType } from '@src/contexts/msiContext/MsiContextType'

export interface CheckinData {
  data: any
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
  last_date: string | null
  add_working_days: string | null
  disable_ip?: boolean
  disable_ip_restriction?: any
  department?: {
    id: null | number
    name?: string
  }
  roles: roleType[]
  check_in_time: string | null
  check_out_time: string | null
  status: any
  name?: string
  departmentId?: number
  updated_at?: string
}
export interface departmentType {
  id: number
  name: string
  description?: string
}
interface teamType {
  id: number
  name: string
  manager: string
  team_lead: string
}
export interface userDataType {
  id?: number | null
  employee_Id?: number
  joining_date?: string | null
  cnic_number: string
  first_name: string
  last_name: string
  email: string
  profile_pic: string
  phone: null | string
  designation: string | number
  is_check_in_enabled?: boolean | null
  leave_balance: number
  employee_status?: string
  employment_type?: string
  last_date?: string | null | any
  department: departmentType
  roles: roleType[]
  date_of_birth: string | null | any
  password?: any
  teams?: teamType | null
  //
  employee_id?: number | null
  role_id: number[]
  department_id?: any
  casual_leave_balance?: number | undefined | any
  annual_leave_balance?: number | undefined | any
  equipment: msiDataType[]
  add_working_days: string | null
  workFrom?: string | null
  workTo?: string | null
  bank_name?: string | null
  account_number?: string | null
  account_title?: string | null
  iban?: string | null
  branch_code?: string | null
  branch_name?: string | null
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
  employmentType: string | any
  dateOfBirth: string | null | any
  joiningDate: string | null | any
  lastDate: string | null | any
  casualLeaveBalance?: number | null
  annualLeaveBalance?: number | null
  addWorkingDays?: string | null
  workFrom?: string | null
  workTo?: string | null
  bankName?: string | null
  accountNumber?: string | null
  accountTitle?: string | null
  iban?: string | null
  branchCode?: string | null
  branchName?: string | null
}
export interface attendenceHistory {
  id: number
  user_id: number
  check_in_time: string
  check_out_time: string
  break_in_time: string
  break_out_time: string
  created_at?: string
  status: string
  user: {
    id: number
    employee_id: number
    first_name: string
  }
}
export interface attendenceHistoryPagination {
  total: number
  per_page: number
  current_page: number
  last_page: number
  first_page: number
}

export interface historyType {
  leaveHistory: []
  totalLeavesApplied: number
  attendanceHistory: attendenceHistory[]
  attendenceHistoryPagination: attendenceHistoryPagination
}

export interface CheckinContextType {
  allUsers: user[]
  userData: userDataType | null
  formData: formDataType
  userResponse: any
  pagination: attendenceHistoryPagination | null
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
