import { createContext } from 'react'
import { AuthContextType, AuthState } from '@src/api/auth/types'

export const initialState: AuthState = {
  token: null,
}

export const AuthContext = createContext<AuthContextType>({
  state: initialState,
  dispatch: () => null,
  authenticatedUser: {
    id: null,
    checkInTime: null,
    checkOutTime: null,
    status: false,
    firstName: null,
    lastName: null,
    email: null,
    role: null,
    isCheckInEnabled: false,
    profilePic: '',
    designation: null,
    phone: null,
    leaveBalance: null,
  },
  handleLogin: async () => {},
  handleLogout: async () => {},
  handleAuthentication: async () => {},
})
