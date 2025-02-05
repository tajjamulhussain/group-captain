import { Dispatch, ReactNode } from 'react'

export interface AuthState {
  token: string | null
}
export interface AuthAction {
  type: string
  payload: object
}

export type ProviderProps = {
  children: ReactNode
}

export interface AuthContextType {
  state: AuthState
  authenticatedUser: {
    employeeId: number | null
    departmentId: number | null
    joiningDate: string | null
    cnicNumber: string | null
    employeeStatus: string | null
    lastDate: string | null
    roles: string[] | null
    permissions: string[] | null
    firstName: string | null
    checkInTime: string | null | any
    checkOutTime: string | null
    lastName: string | null
    email: string | null
    id: number | null
    status: boolean
    isCheckInEnabled: boolean
    profilePic: string | undefined
    designation: null | string
    phone: null | string
    leaveBalance: null | number
  }
  dispatch: Dispatch<AuthAction>
  handleLogin: (data: Login) => Promise<void>
  handleLogout: () => void
  handleAuthentication: () => Promise<void>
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
