import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { useCheckin } from '@src/hooks/useCheckin'
import { Button } from '@src/components/ui/button'

const page = () => {
  const [email, setEmail] = useState('')
  const [emailSend, setEmailSend] = useState(true)

  const navigate = useNavigate()
  const { createUser } = useCheckin()

  const handleSubmit = (e: any) => {
    e.preventDefault()
    if (!email) {
      toast.warning('Please enter your email address')
      return
    }
    createUser('/auth/forgot-password', { email: email })
    toast.success('If an account with that email exists, we will send you a password reset link')
    setEmailSend(false)
  }
  return (
    <div>
      <div className='flex h-screen items-center justify-center bg-[#3657C3]/40'>
        <div className='mx-auto w-full max-w-[80%] rounded-lg border border-gray-300 bg-white p-5 shadow-lg sm:max-w-[50%]'>
          {emailSend ?
            <>
              <h2 className='mb-4 text-center text-xl font-semibold'>Forgot Password</h2>
              <form onSubmit={handleSubmit}>
                <div className='space-y-6'>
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

                  <div className='flex items-center justify-center gap-3'>
                    <Button shadow='sm' className='flex-1' type='submit'>
                      Send Reset Link
                    </Button>
                    <Button
                      shadow='sm'
                      onClick={() => {
                        navigate('/login')
                      }}
                      className='flex-1'
                    >
                      Login
                    </Button>
                  </div>
                </div>
              </form>
            </>
          : <h2 className='text-center font-serif text-2xl font-bold text-gray-600'>Please Check Your Email </h2>}
        </div>
      </div>
    </div>
  )
}

export default page
