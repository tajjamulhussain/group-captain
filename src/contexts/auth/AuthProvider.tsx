import { useEffect, useReducer, useState } from 'react'
import { authApi, authenticationApi } from '@src/api/auth'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { AuthProviderProps, Login, User } from '@src/contexts/auth'
import { AuthContext, initialState } from '@src/contexts/auth/AuthContext'
import { auth_action } from '@src/contexts/auth/authActions'
import { authReducer } from '@src/contexts/auth/authReducer'
import { storage } from '@src/utils/storage'
import { ACCESS_TOKEN } from '@src/utils/storage/variables'

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const navigate = useNavigate()
  const [state, dispatch] = useReducer(authReducer, initialState)
  const [user, setUser] = useState<User | null>(null)

  // handle authentication
  const handleAuthentication = async () => {
    if (storage.get(ACCESS_TOKEN) && storage.isAuthenticated(ACCESS_TOKEN)) {
      try {
        await authenticationApi('/auth').then((res: any) => {
          if (res.code === 200) {
            setUser(res.data.user as User)
          } else {
            storage.remove(ACCESS_TOKEN)
            setUser(null)
          }
        })
      } catch (error) {
        storage.remove(ACCESS_TOKEN)
        setUser(null)
      }
    } else {
      setUser(null)
    }
  }

  useEffect(() => {
    handleAuthentication()
  }, [storage.isAuthenticated(ACCESS_TOKEN)])

  // handle login
  const handleLogin = async (data: Login) => {
    try {
      const res: any = await authApi('/login', data)
      if (res.code === 200) {
        const token = res.result.token
        if (!token) {
          toast.error('Token not received. Please try again.')
          return
        }
        
        // Save token first, then navigate
        storage.set(ACCESS_TOKEN, token)
        
        // Wait a bit to ensure token is saved (especially for slow internet)
        await new Promise(resolve => setTimeout(resolve, 100))
        
        // Verify token was saved
        if (!storage.isAuthenticated(ACCESS_TOKEN)) {
          toast.error('Failed to save authentication token. Please try again.')
          return
        }
        
        dispatch({
          type: auth_action.USER_LOGIN,
          payload: { token: token },
        })
        
        // Set user immediately after token is saved
        await handleAuthentication()
        
        toast.success(res.message)
        navigate('/')
      } else {
        toast.error(res.message || 'Login failed. Please try again.')
      }
    } catch (error: any) {
      const message = error?.response?.data?.message || error?.message || 'Unable to login right now. Please try again later.'
      toast.error(message)
    }
  }

  // handle logout
  const handleLogout = async () => {
    storage.remove(ACCESS_TOKEN)
    dispatch({
      type: auth_action.USER_LOGOUT,
      payload: { token: null },
    })
    handleAuthentication()
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        setUser,
        state,
        dispatch,
        handleLogin,
        handleLogout,
        handleAuthentication,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}
