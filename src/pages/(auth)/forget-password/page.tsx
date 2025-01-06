import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { useCheckin } from '@src/hooks/useCheckin'
import { Logo } from '@src/components/logo/logo'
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
    <div className='flex h-dvh w-full items-center justify-between bg-background'>
      <div className='mx-auto w-full max-w-screen-sm rounded-md border border-divider bg-content2 px-6 py-10 text-content2-foreground shadow-large'>
        {emailSend ?
          <div className='space-y-4'>
            <div className='flex items-center justify-center'>
              <Logo />
            </div>
            <p className='text-center font-primary text-xs font-medium'>Forgot Password</p>
            <form onSubmit={handleSubmit}>
              <div className='space-y-4'>
                <div className='group relative z-0 w-full max-w-screen-sm'>
                  <input
                    id='email'
                    name='email'
                    type='email'
                    placeholder=''
                    onChange={(e) => setEmail(e.target.value)}
                    className={`text-forground peer block w-full appearance-none border-0 border-b-2 border-divider bg-transparent px-0 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-0`}
                  />
                  <label
                    htmlFor='email'
                    className={`absolute top-3 -z-10 origin-[0] -translate-y-6 scale-75 transform text-sm text-foreground-400 duration-300 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:start-0 peer-focus:-translate-y-6 peer-focus:scale-75 peer-focus:font-medium peer-focus:text-primary rtl:peer-focus:left-auto rtl:peer-focus:translate-x-1/4`}
                  >
                    Email
                  </label>
                </div>

                <div className='flex items-center justify-center gap-1.5'>
                  <Button
                    //  color='accent'
                    shadow='sm'
                    fullWidth
                    type='submit'
                    size='xs'
                  >
                    Send Reset Link
                  </Button>
                  <Button
                    shadow='sm'
                    size='xs'
                    onClick={() => {
                      navigate('/login')
                    }}
                    fullWidth
                  >
                    Login
                  </Button>
                </div>
              </div>
            </form>
          </div>
        : <h2 className='text-center font-serif text-2xl font-bold text-gray-600'>Please Check Your Email </h2>}
      </div>
    </div>
  )
}

export default page
