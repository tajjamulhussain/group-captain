// import { useEffect } from 'react'
// import { useNavigate } from 'react-router-dom'
// import { useAuth } from '@src/hooks'
import { RootLayout } from '@src/layouts/rootLayout/RootLayout'

// import { ACCESS_TOKEN, storage } from '@src/utils/storage'

export default function layout() {
  // const { authenticatedUser, handleAuthentication } = useAuth()
  // const navigate = useNavigate()
  // useEffect(() => {
  //   handleAuthentication()
  // }, [storage.get(ACCESS_TOKEN)])

  // if (!authenticatedUser.status) {
  //   navigate('/login')
  // }

  return (
    <>
      <RootLayout />
    </>
  )
}
