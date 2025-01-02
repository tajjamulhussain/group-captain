import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '@src/hooks'
import { AuthLayout } from '@src/layouts/authLayout/AuthLayout'
import { PageTransition } from '@src/components/animations'
import { ACCESS_TOKEN, storage } from '@src/utils/storage'

export default function Layout() {
  const { authenticatedUser, handleAuthentication } = useAuth()
  const navigate = useNavigate()
  useEffect(() => {
    handleAuthentication()
  }, [storage.get(ACCESS_TOKEN)])

  if (authenticatedUser.status) {
    navigate('/')
  }
  console.log(authenticatedUser.status, 'auth user status')
  return (
    <PageTransition>
      <AuthLayout />
    </PageTransition>
  )
}
