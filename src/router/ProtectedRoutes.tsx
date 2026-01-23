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
        setIsLoading(false)
      } else {
        setIsAuthorized(true)
        navigate('/login', { state: { from: location } })
      }
    }
    check()
  }, [location.pathname, token])

  // Separate effect to check authorization when user is loaded
  useEffect(() => {
    if (!token) return

    if (roles.length > 0) {
      if (user && user?.roles?.length > 0) {
        // Case-insensitive role comparison for production compatibility
        const hasAccess = roles.some((role) => 
          user.roles.some((userRole: Role) => 
            userRole.name?.toLowerCase() === role.toLowerCase()
          )
        )
        const userPermissions = user.roles.map((role: Role) => role.permissions || []).flat()
        setPermissions(userPermissions as unknown as Permission[])
        setIsAuthorized(hasAccess)
      } else {
        // Has role restrictions but user not loaded or has no roles - deny access
        setIsAuthorized(false)
      }
    } else {
      // No role restrictions, allow access
      setIsAuthorized(true)
    }
  }, [user, roles, token])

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
