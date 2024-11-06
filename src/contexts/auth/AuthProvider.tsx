import { useEffect, useReducer, useState } from 'react'
import { authApi, authenticationApi } from '@src/api/auth'
import { Login, ProviderProps } from '@src/api/auth/types'
import { useNavigate } from 'react-router-dom'
import { AuthContext, initialState } from '@src/contexts/auth/AuthContext'
import { auth_action } from '@src/contexts/auth/authActions'
import { authReducer } from '@src/contexts/auth/authReducer'
import { storage } from '@src/utils/storage'
import { ACCESS_TOKEN } from '@src/utils/storage/variables'

export const AuthProvider = ({ children }: ProviderProps) => {
  const navigate = useNavigate()
  const [state, dispatch] = useReducer(authReducer, initialState)
  const [authenticatedUser, setAuthenticatedUser] = useState({
    id: null,
    name: null,
    status: false,
  })

  // handle authentication
  const handleAuthentication = async () => {
    if (storage.get(ACCESS_TOKEN) && storage.isAuthenticated(ACCESS_TOKEN)) {
      try {
        await authenticationApi('/auth').then((res: any) => {
          if (res.code === 200) {
            setAuthenticatedUser({
              id: res.result.id,
              name: res.result.name,
              status: true,
            })
          } else {
            storage.remove(ACCESS_TOKEN)
            setAuthenticatedUser({ id: null, status: false, name: null })
          }
        })
      } catch (error) {
        storage.remove(ACCESS_TOKEN)
        setAuthenticatedUser({ id: null, status: false, name: null })
      }
    } else {
      setAuthenticatedUser({ id: null, status: false, name: null })
    }
  }

  useEffect(() => {
    handleAuthentication()
  }, [storage.isAuthenticated(ACCESS_TOKEN)])

  // handle login
  const handleLogin = async (data: Login) => {
    await authApi('/login', data).then((res: any) => {
      try {
        console.log('log in res ==>', res)
        const token = res.result.token
        dispatch({
          type: auth_action.USER_LOGIN,
          payload: { token: token },
        })
        storage.set(ACCESS_TOKEN, token)
        // window.showToast('User Login Succssfully.', 'success');

        navigate('/')
      } catch (err: any) {
        // window.showToast(err, 'error');
      }
    })
  }

  // handle logout
  const handleLogout = async () => {
    storage.remove(ACCESS_TOKEN)
    dispatch({
      type: auth_action.USER_LOGOUT,
      payload: { token: null },
    })
    handleAuthentication()
    // window.showToast('User Logout Succssfully.', 'success');
  }

  return (
    <AuthContext.Provider
      value={{
        state,
        dispatch,
        authenticatedUser,
        handleLogin,
        handleLogout,
        handleAuthentication,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}
