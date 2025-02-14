import { AuthAction, AuthState } from '@src/contexts/auth'
import { auth_action } from '@src/contexts/auth/authActions'

export const authReducer = (state: AuthState, action: AuthAction) => {
  switch (action.type) {
    case auth_action.USER_LOGIN: {
      return { ...state, ...action.payload }
    }
    case auth_action.CURRENT_USER: {
      return { ...state, ...action.payload }
    }
    default:
      return state
  }
}
