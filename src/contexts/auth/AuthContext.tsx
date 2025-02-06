import { createContext } from 'react'
import { AuthContextType, AuthState } from '@src/contexts/auth'

export const initialState: AuthState = {
  token: null,
}

export const AuthContext = createContext<AuthContextType | null>(null)
