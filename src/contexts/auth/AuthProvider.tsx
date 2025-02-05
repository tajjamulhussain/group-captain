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
    checkInTime: null,
    checkOutTime: null,
    lastName: null,
    email: null,
    // role: null,
    status: false,
    profilePic: '',
    designation: null,
    phone: null,
    isCheckInEnabled: false,
    leaveBalance: null,
    //
    employeeId: null,
    departmentId: null,
    joiningDate: null,
    cnicNumber: null,
    employeeStatus: null,
    lastDate: null,
    roles: null,
    permissions: null,
  })
  // console.log(authenticatedUser, 'authenticatedUser >>>>>')

  // handle authentication
  const handleAuthentication = async () => {
    if (storage.get(ACCESS_TOKEN) && storage.isAuthenticated(ACCESS_TOKEN)) {
      try {
        await authenticationApi('/auth').then((res: any) => {
          // console.log('user authenticate response >>', res)
          if (res.code === 200) {
            setAuthenticatedUser({
              id: res.data.user.id,
              firstName: res.data.user.firstName,
              checkInTime: res.data.user.checkInTime,
              checkOutTime: res.data.user.checkOutTime,
              lastName: res.data.user.lastName,
              email: res.data.user.email,
              // role: res.data.user.role,
              isCheckInEnabled: res.data.user.isCheckInEnabled,
              status: true,
              profilePic: res.data.user.profilePic,
              designation: res.data.user.designation,
              phone: res.data.user.phone,
              leaveBalance: res.data.user.leaveBalance,
              //
              employeeId: res.data.user.employeeId,
              departmentId: res.data.user.departmentId,
              joiningDate: res.data.user.joiningDate,
              cnicNumber: res.data.user.cnicNumber,
              employeeStatus: res.data.user.employeeStatus,
              lastDate: res.data.user.lastDate,
              roles: res.data.user.roles,
              permissions: res.data.user.permissions,
            })
          } else {
            storage.remove(ACCESS_TOKEN)
            setAuthenticatedUser({
              id: null,
              checkInTime: null,
              checkOutTime: null,
              status: false,
              firstName: null,
              lastName: null,
              email: null,
              // role: null,
              isCheckInEnabled: false,
              profilePic: '',
              designation: null,
              phone: null,
              leaveBalance: null,
              //
              employeeId: null,
              departmentId: null,
              joiningDate: null,
              cnicNumber: null,
              employeeStatus: null,
              lastDate: null,
              roles: null,
              permissions: null,
            })
          }
        })
      } catch (error) {
        storage.remove(ACCESS_TOKEN)
        setAuthenticatedUser({
          id: null,
          checkInTime: null,
          checkOutTime: null,
          status: false,
          firstName: null,
          lastName: null,
          email: null,
          // role: null,
          isCheckInEnabled: false,
          profilePic: '',
          designation: null,
          phone: null,
          leaveBalance: null,
          //
          employeeId: null,
          departmentId: null,
          joiningDate: null,
          cnicNumber: null,
          employeeStatus: null,
          lastDate: null,
          roles: null,
          permissions: null,
        })
      }
    } else {
      setAuthenticatedUser({
        id: null,
        checkInTime: null,
        checkOutTime: null,
        status: false,
        firstName: null,
        lastName: null,
        email: null,
        // role: null,
        isCheckInEnabled: false,
        profilePic: '',
        designation: null,
        phone: null,
        leaveBalance: null,
        //
        employeeId: null,
        departmentId: null,
        joiningDate: null,
        cnicNumber: null,
        employeeStatus: null,
        lastDate: null,
        roles: null,
        permissions: null,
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
        if (res.code === 200) {
          const token = res.result.token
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
