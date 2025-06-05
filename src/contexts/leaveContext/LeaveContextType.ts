import { ReactNode } from 'react'

export interface leaveDataType {
  id: number
  user_id: number
  leave_type: string
  leaveType: string
  startDate: string
  start_date: string
  end_date: string
  endDate: string
  days_requested: number
  daysRequested: number
  status: string
  reason: string
  status_button: string
  check_in_time?: string
  check_out_time?: string
  created_at?: any
  leave_duration?: number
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
  }
}
export interface leaveHistoryPagination {
  total: number
  per_page: number
  current_page: number
  last_page: number
  first_page: number
}
export interface LeaveContextType {
  leaveHistory: leaveDataType[]
  allLeaveHistory: leaveDataType[]
  approvedLeaves: any[]
  myLeaves: leaveDataType[]
  userHistory: leaveDataType[]
  singleLeave: leaveDataType | null
  pagination: leaveHistoryPagination | null
  handleAddRecord: (endpoint: string, data?: any) => void
  fetchUsersLeaveRecords: (endpoint: string, data?: any) => void
  fetchSingleRecord: (endpoint: string) => void
  handleUpdateRecord: (endpoint: string, data?: any) => void
  fetchAllLeaveRecord: (endpoint: string) => void
  handleDeleteRecord: (id: any) => void
}

export interface LeaveProviderProps {
  children: ReactNode
}
