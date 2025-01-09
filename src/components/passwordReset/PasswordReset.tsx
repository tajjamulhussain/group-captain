import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { useAuth } from '@src/hooks'
import { useCheckin } from '@src/hooks/useCheckin'
import { Button } from '@src/components/ui/button'
import { ACCESS_TOKEN, storage } from '@src/utils/storage'

export const PasswordReset = () => {
  const { authenticatedUser } = useAuth()
  const [confirmPassword, setConfirmPassword] = useState('')
  const [password, setPassword] = useState('')

  const navigate = useNavigate()
  const { createUser } = useCheckin()

  const urlParams = new URLSearchParams(window.location.search)
  const urlToken = urlParams.get('token')
  const token = urlToken || storage.get(ACCESS_TOKEN)

  const handleSubmit = (e: any) => {
    e.preventDefault()

    if (!password || password.length < 6) {
      toast.dark('Enter a new password with a minimum of 6 characters')
      return
    }

    if (!confirmPassword || confirmPassword.length < 6) {
      toast.dark('Enter a confirm password with a minimum of 6 characters')
      return
    }

    if (confirmPassword === password) {
      createUser(`/auth/reset-password/${token}`, { password })
      navigate('/')
    } else {
      toast.warning('Passwords do not match')
    }
    setPassword('')
    setConfirmPassword('')
  }

  return (
    <div>
      <div className='flex h-screen items-center justify-center'>
        <div className='mx-auto w-full max-w-[90%] rounded-lg border border-gray-300 bg-content1 p-4 shadow-lg sm:max-w-[50%]'>
          <h2 className='mb-4 text-center font-mono text-2xl font-semibold'>Reset Password</h2>

          <form className='space-y-6' onSubmit={handleSubmit}>
            <div>
              <div className='mb-4'>
                <label htmlFor='newPassword' className='block text-sm font-semibold'>
                  New Password :
                </label>
                <input
                  type='password'
                  id='newPassword'
                  className='mt-1 w-full rounded-md border p-2 focus:border-foreground-500 focus:outline-none'
                  placeholder='New Password'
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
              <div className='mb-4'>
                <label htmlFor='confirmPassword' className='block text-sm font-semibold'>
                  Confirm Password :
                </label>
                <input
                  type='password'
                  id='confirmPassword'
                  className='mt-1 w-full rounded-md border p-2 focus:border-foreground-500 focus:outline-none'
                  placeholder='Confirm Password'
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
              </div>
            </div>
            <div className='flex items-center justify-center gap-3'>
              <Button shadow='sm' type='submit' className='flex-1 font-sans'>
                Change Password
              </Button>
              <Button
                className='flex-1 font-sans'
                shadow='sm'
                onClick={() => {
                  authenticatedUser.status ? navigate('/') : navigate('/login')
                }}
              >
                {authenticatedUser.status ? 'Home' : 'Login'}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

//   const url = window.location.href
//   const urlParams = new URLSearchParams(new URL(url).search)
//   const token = urlParams.get('token')

//   console.log(token, 'testing token >>>>')
