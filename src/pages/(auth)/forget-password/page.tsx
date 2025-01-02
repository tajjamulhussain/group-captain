import { useState } from 'react'
import { toast } from 'react-toastify'
import { useCheckin } from '@src/hooks/useCheckin'
import { Button } from '@src/components/ui/button'

const page = () => {
  const [email, setEmail] = useState('')

  const { createUser } = useCheckin()
  console.log(email, 'email')
  const handleSubmit = (e: any) => {
    e.preventDefault()
    if (!email) {
      toast.warning('Please enter your email address')
      return
    }
    createUser('/auth/forgot-password', { email: email })
    toast.success('If an account with that email exists, we will send you a password reset link')
  }
  return (
    <div>
      <div className='flex h-screen items-center justify-center bg-[#3657C3]/40'>
        <div className='mx-auto w-full max-w-[50%] rounded-lg border border-gray-300 bg-white p-5 shadow-lg'>
          <h2 className='mb-4 text-center text-xl font-semibold'>Forgot Password</h2>

          <form onSubmit={handleSubmit}>
            <div className='mb-4'>
              <label htmlFor='email' className='block text-sm font-semibold text-gray-700'>
                Email Address :
              </label>
              <input
                type='email'
                id='email'
                className='mt-1 w-full rounded-md border border-gray-300 p-2'
                placeholder='Enter your email'
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className='flex items-center justify-center'>
              <Button shadow='sm' type='submit'>
                Send Reset Link
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default page
