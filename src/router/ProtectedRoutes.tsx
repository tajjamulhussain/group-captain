import React, { Suspense, useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '@src/hooks'
import { NotFound } from '@src/components/pages/notFound/NotFound'
import { Loader } from '@src/components/ui/loader'
import { ACCESS_TOKEN, storage } from '@src/utils/storage'

interface ProtectedRouteProps {
  roles?: string[]
  children: React.ReactNode
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ roles = [], children }) => {
  const token: string | null = storage.get<string>(ACCESS_TOKEN)
  const { user, handleAuthentication } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [isAuthorized, setIsAuthorized] = useState<boolean | null>(null)
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [permissions, setPermissions] = useState<Permission[]>([])

  useEffect(() => {
    const publicPaths = ['/forget-password', '/reset-password']
    const check = async () => {
      if (publicPaths.includes(location.pathname)) {
        setIsAuthorized(true)
        return
      }
      if (token) {
        setIsLoading(true)
        await handleAuthentication()

        if (roles.length > 0 && user && user?.roles.length > 0) {
          const hasAccess = roles.some((role) => user.roles.some((userRole: Role) => userRole.name === role))
          const userPermissions = user.roles.map((role: Role) => role.permissions || []).flat()
          setPermissions(userPermissions as unknown as Permission[])

          setIsAuthorized(hasAccess)
          setIsLoading(false)
        } else {
          setIsLoading(false)
          setIsAuthorized(true)
        }
      } else {
        setIsAuthorized(true)
        navigate('/login', { state: { from: location } })
      }
    }
    check()
  }, [location.pathname, token])

  if (isAuthorized === null || isLoading) {
    return <Loader />
  }

  return (
    <Suspense fallback={<Loader />}>
      {!isAuthorized ?
        <NotFound />
      : React.cloneElement(children as React.ReactElement<PageProps>, {
          roles: user?.roles?.[0],
          permissions,
        })
      }
    </Suspense>
  )
}
// import React, { Suspense, useEffect, useState } from 'react'
// import { useLocation, useNavigate } from 'react-router-dom'
// import { useAuth } from '@src/hooks'
// import { NotFound } from '@src/components/pages/notFound/NotFound'
// import { Loader } from '@src/components/ui/loader'
// import { ACCESS_TOKEN, storage } from '@src/utils/storage'
// interface ProtectedRouteProps {
//   roles?: string[]
//   children: React.ReactNode
// }
// export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ roles = [], children }) => {
//   const token: string | null = storage.get<string>(ACCESS_TOKEN)
//   const { user, handleAuthentication } = useAuth()
//   const navigate = useNavigate()
//   const location = useLocation()
//   const [isAuthorized, setIsAuthorized] = useState<boolean | null>(null)
//   const [isLoading, setIsLoading] = useState<boolean>(false)
//   const [permissions, setPermissions] = useState<Permission[]>([])
//   // Add paths that don't require authentication
//   const publicPaths = ['/forget-password']
//   useEffect(() => {
//     const check = async () => {
//       // Allow access to public paths without authentication
//       if (publicPaths.includes(location.pathname)) {
//         setIsAuthorized(true)
//         return
//       }
//       if (token) {
//         setIsLoading(true)
//         await handleAuthentication()
//         if (roles.length > 0 && user && user?.roles.length > 0) {
//           const hasAccess = roles.some((role) => user.roles.some((userRole: Role) => userRole.name === role))
//           const userPermissions = user.roles.map((role: Role) => role.permissions || []).flat()
//           setPermissions(userPermissions as unknown as Permission[])
//           setIsAuthorized(hasAccess)
//           setIsLoading(false)
//         } else {
//           setIsLoading(false)
//           setIsAuthorized(true)
//         }
//       } else {
//         setIsAuthorized(true)
//         navigate('/login', { state: { from: location } })
//       }
//     }
//     check()
//   }, [location.pathname, token])
//   if (isAuthorized === null || isLoading) {
//     return <Loader />
//   }
//   return (
//     <Suspense fallback={<Loader />}>
//       {!isAuthorized ?
//         <NotFound />
//       : React.cloneElement(children as React.ReactElement<PageProps>, {
//           roles: user?.roles?.[0],
//           permissions,
//         })
//       }
//     </Suspense>
//   )
// }
