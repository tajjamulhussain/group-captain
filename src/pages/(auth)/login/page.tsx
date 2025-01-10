import { ChangeEvent, FormEvent, useState } from 'react'
import { useAuth } from '@src/hooks'
import { Logo } from '@src/components/logo/logo'
import { Button } from '@src/components/ui/button'
import { Input } from '@src/components/ui/input/Input'
import { emailValidator } from '@src/utils/validations/emailValidation'

interface LoginForm {
  email: { name: string; value: string; error: string }
  password: { name: string; value: string; error: string }
}

export default function Login() {
  const { handleLogin } = useAuth()
  const [form, setForm] = useState<LoginForm>({
    email: { name: 'email', value: '', error: '' },
    password: { name: 'password', value: '', error: '' },
  })

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target
    setForm((prevForm) => ({
      ...prevForm,
      [name]: {
        ...(prevForm[name as keyof LoginForm] as any),
        value: type === 'checkbox' ? checked : value,
        error: '',
      },
    }))
  }
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const newForm = { ...form }

    if (!newForm.email?.value.trim()) {
      newForm.email.error = 'Email is required'
    } else if (!emailValidator(newForm.email.value)) {
      newForm.email.error = 'Please provide a valid email address'
    }

    if (!newForm.password?.value.trim()) {
      newForm.password.error = 'Password is required'
    }

    if (newForm.email.error || newForm.password.error) {
      setForm(newForm)
      return
    }
    const isAnyFieldEmpty = Object.values(form).some((value) => value === '')
    console.log('isAnyFieldEmpty==>', isAnyFieldEmpty)
    if (!isAnyFieldEmpty) {
      handleLogin({
        email: form.email.value,
        password: form.password.value,
      })
    }
  }

  return (
    <div className='flex h-dvh w-full items-center justify-between bg-background'>
      <div className='mx-auto w-full max-w-screen-sm rounded-md border border-divider bg-content2 px-6 py-10 text-content2-foreground shadow-large'>
        <form className='space-y-8' onSubmit={handleSubmit}>
          <div className='space-y-4'>
            <div className='flex items-center justify-center'>
              <Logo />
            </div>
            <p className='text-center font-primary text-sm font-medium'>Welcome back login</p>
          </div>

          <Input
            label='Email :'
            id='email'
            value={form.email.value}
            name='email'
            type='email'
            placeholder=''
            onChange={handleChange}
          />
          <Input
            value={form.password.value}
            label='Password :'
            id='password'
            placeholder=''
            type='password'
            name='password'
            onChange={handleChange}
          />

          <div className='space-y-3'>
            <Button fullWidth shadow='sm' type='submit' size='xs'>
              Login
            </Button>

            {/* <Link to='/forget-password' className='block text-center text-xs text-accent underline hover:text-opacity-80'>
              Forget Your Password?
            </Link> */}
          </div>
        </form>
      </div>
    </div>
  )
}
