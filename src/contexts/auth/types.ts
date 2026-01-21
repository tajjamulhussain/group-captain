import { Dispatch, ReactNode } from 'react'
import { msiDataType } from '@src/contexts/msiContext/MsiContextType'

export interface AuthAction {
  type: string
  payload: object
}

export interface ActionTypes {
  USER_LOGIN: string
  USER_LOGOUT: string
  CURRENT_USER: string
}

export interface AuthState {
  token: string | null
}

export interface Login {
  email: string
  password: string
}

export interface Profile {
  first_name: string
  last_name: string
  street: string
  city: string
  state: string
  country: string
}

export type AuthProviderProps = {
  children: ReactNode
}
interface teamType {
  id: number
  name: string
  manager: string
  team_lead: string
}
export interface User {
  id: number
  email: string
  employeeId: number
  firstName: string
  lastName: string
  status: boolean
  profilePic: string
  designation?: string
  phone: string | null
  leaveBalance: number
  roles: Role[]
  employeeStatus: any
  addWorkingDays: string | null
  isCheckInEnabled: boolean
  checkInTime: string | null
  brakeInTime?: string | null
  brakeOutTime?: string | null
  checkOutTime: string | null
  departmentId: number | null
  joiningDate: string | null
  lastDate: string | null
  cnicNumber: string | null
  department?: string | null | any
  casualLeaveBalance?: number | null | any
  annualLeaveBalance?: number | null | any
  employmentType?: string
  equipment: msiDataType[]
  dateOfBirth: string | null
  teams?: teamType | null
  bankName?: string | null
  accountNumber?: string | null
  accountTitle?: string | null
  iban?: string | null
  branchCode?: string | null
  branchName?: string | null
}

export interface AuthContextType {
  user: User | null
  state: AuthState
  setUser: React.Dispatch<React.SetStateAction<User | null>>
  handleLogout: () => void
  dispatch: Dispatch<AuthAction>
  handleAuthentication: () => Promise<void>
  handleLogin: (data: Login) => Promise<void>
}
