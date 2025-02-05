import { Suspense, useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
// import { Role } from '@src/contexts/auth'
import { useAuth } from '@src/hooks'
import { NotFound } from '@src/components/pages/notFound/NotFound'
import { Loader } from '@src/components/ui/loader'
import { ACCESS_TOKEN, storage } from '@src/utils/storage'

interface ProtectedRouteProps {
  roles?: string[]
  children: React.ReactNode
}
export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ roles = [], children }) => {
  const token = storage.get<string>(ACCESS_TOKEN)
  const { authenticatedUser, handleAuthentication } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [isAuthorized, setIsAuthorized] = useState<boolean | null>(null)
  const [isLoading, setIsLoading] = useState<boolean>(false)
  console.log('authenticated user', authenticatedUser)
  useEffect(() => {
    const check = async () => {
      if (token) {
        await handleAuthentication()
        if (roles.length > 0 && authenticatedUser && authenticatedUser.roles && authenticatedUser.roles?.length > 0) {
          setIsLoading(true)
          const hasAccess = roles.some((role) => authenticatedUser.roles?.some((userRole) => userRole === role))

          setIsAuthorized(hasAccess)
          setIsLoading(false)
        } else {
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
      : children}
    </Suspense>
  )
}
// import { Suspense, useEffect, useState } from 'react'
// import { useLocation, useNavigate } from 'react-router-dom'
// import { Role } from '@src/contexts/auth'
// import { useAuth } from '@src/hooks'
// import { NotFound } from '@src/components/pages/notFound/NotFound'
// import { Loader } from '@src/components/ui/loader'
// import { ACCESS_TOKEN, storage } from '@src/utils/storage'
// interface ProtectedRouteProps {
//   roles?: string[]
//   children: React.ReactNode
// }
// export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ roles = [], children }) => {
//   const token = storage.get<string>(ACCESS_TOKEN)
//   const { user, handleAuthentication } = useAuth()
//   const navigate = useNavigate()
//   const location = useLocation()
//   const [isAuthorized, setIsAuthorized] = useState<boolean | null>(null)
//   const [isLoading, setIsLoading] = useState<boolean>(false)
//   useEffect(() => {
//     const check = async () => {
//       if (token) {
//         await handleAuthentication()
//         if (roles.length > 0 && user && user.roles?.length > 0) {
//           setIsLoading(true)
//           const hasAccess = roles.some((role) => user.roles.some((userRole: Role) => userRole.name === role))
//           setIsAuthorized(hasAccess)
//           setIsLoading(false)
//         } else {
//           setIsAuthorized(true)
//         }
//       } else {
//         setIsAuthorized(true)
//         navigate('/login', { state: { from: location } })
//       }
//     }
//     check()
//   }, [location.pathname, token, user?.roles])
//   if (isAuthorized === null || isLoading) {
//     return <Loader />
//   }
//   return (
//     <Suspense fallback={<Loader />}>
//       {!isAuthorized ?
//         <NotFound />
//       : children}
//     </Suspense>
//   )
// }
