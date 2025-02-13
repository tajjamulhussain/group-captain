import { Dispatch, ReactNode } from 'react'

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

export interface User {
  id: number
  email: string
  employeeId: number
  // employee_Id: number
  firstName: string
  lastName: string
  status: boolean
  profilePic: string
  designation?: string
  phone: string | null
  leaveBalance: number
  roles: Role[]
  isCheckInEnabled: boolean
  checkInTime: string | null
  checkOutTime: string | null
  departmentId: number | null
  joiningDate: string | null
  cnicNumber: string | null
  department?: string | null | any
}

export interface AuthContextType {
  user: User | null
  state: AuthState
  handleLogout: () => void
  dispatch: Dispatch<AuthAction>
  handleAuthentication: () => Promise<void>
  handleLogin: (data: Login) => Promise<void>
}
