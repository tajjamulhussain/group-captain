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
  firstName: string
  checkInTime: string | null
  checkOutTime: string | null
  lastName: string
  email: string
  status: boolean
  profilePic: string
  designation: string | null
  phone: string | null
  isCheckInEnabled: boolean
  leaveBalance: any
  role: Role[]
}

export interface AuthContextType {
  state: AuthState
  authenticatedUser: {
    firstName: string | null
    checkInTime: string | null | any
    checkOutTime: string | null
    lastName: string | null
    email: string | null
    role: null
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
