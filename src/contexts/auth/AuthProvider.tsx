import { useEffect, useReducer, useState } from 'react'
import { authApi, authenticationApi } from '@src/api/auth'
import { Login, ProviderProps } from '@src/api/auth/types'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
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
    firstName: null,
    lastName: null,
    email: null,
    role: null,
    status: false,
    isCheckInEnabled: false,
  })
  console.log(authenticatedUser, 'authenticated user >>>>')
  // handle authentication
  const handleAuthentication = async () => {
    if (storage.get(ACCESS_TOKEN) && storage.isAuthenticated(ACCESS_TOKEN)) {
      console.log('check acess token', ACCESS_TOKEN)
      try {
        await authenticationApi('/auth/profile').then((res: any) => {
          console.log('res of auth user', res)
          if (res.statusCode === 200) {
            setAuthenticatedUser({
              id: res.result.id,
              firstName: res.result.firstName,
              lastName: res.result.lastName,
              email: res.result.email,
              role: res.result.role,
              isCheckInEnabled: res.result.isCheckInEnabled,
              status: true,
            })
          } else {
            storage.remove(ACCESS_TOKEN)
            setAuthenticatedUser({
              id: null,
              status: false,
              firstName: null,
              lastName: null,
              email: null,
              role: null,
              isCheckInEnabled: false,
            })
          }
        })
      } catch (error) {
        storage.remove(ACCESS_TOKEN)
        setAuthenticatedUser({
          id: null,
          status: false,
          firstName: null,
          lastName: null,
          email: null,
          role: null,
          isCheckInEnabled: false,
        })
      }
    } else {
      setAuthenticatedUser({
        id: null,
        status: false,
        firstName: null,
        lastName: null,
        email: null,
        role: null,
        isCheckInEnabled: false,
      })
    }
  }

  useEffect(() => {
    handleAuthentication()
  }, [storage.isAuthenticated(ACCESS_TOKEN)])
  // handle login
  const handleLogin = async (data: Login) => {
    await authApi('/login', data)
      .then((res: any) => {
        console.log('log in res ==>', res)
        if (res.statusCode === 200) {
          const token = res.accessToken
          console.log('token ==>', token)
          dispatch({
            type: auth_action.USER_LOGIN,
            payload: { token: token },
          })
          toast.success(res.message)
          storage.set(ACCESS_TOKEN, token)
          navigate('/')
        } else {
          toast.error(res.message || 'Login failed. Please try again.')
        }
      })
      .catch((error) => {
        toast.error(error.message)
      })
  }

  //
  //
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
// handle login
// const handleLogin = async (data: Login) => {
//   await authApi('/login', data).then((res: any) => {
//     console.log('log in res ==>', res)
//     if (res.statusCode === 200) {
//       const token = res.accessToken
//       console.log('token ==>', token)
//       dispatch({
//         type: auth_action.USER_LOGIN,
//         payload: { token: token },
//       })
//       toast.success(res.message)
//       storage.set(ACCESS_TOKEN, token)
//       navigate('/')
//     }
//   })
// }
