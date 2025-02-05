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

  user: {
    employee_id: number
    first_name: string
    id: number
  }
}
export interface LeaveContextType {
  leaveHistory: leaveDataType[]
  myLeaves: leaveDataType[]
  handleAddRecord: (endpoint: string, data?: any) => void
  fetchSingleRecord: (endpoint: string) => void
  handleUpdateRecord: (endpoint: string, data?: any) => void
  fetchAllLeaveRecord: (endpoint: string) => void
  handleDeleteRecord: (id: any) => void
}

export interface LeaveProviderProps {
  children: ReactNode
}
// export interface leaveHistoryIdType {
//   check_in_time: string
//   check_out_time: string
//   id: number
//   user_id: number
//   status: string
//   user: {
//     employee_id: number
//     first_name: string
//     id: number
//   }
// }
