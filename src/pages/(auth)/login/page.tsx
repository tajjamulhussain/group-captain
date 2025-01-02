import { ChangeEvent, FormEvent, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '@src/hooks'
import { Button } from '@src/components/ui/button'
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
  const token = localStorage.getItem('USER_TOKEN')
  console.log(token)
  return (
    <div className='flex h-dvh w-full items-center justify-between bg-[#3657C3]/40'>
      <div className='mx-auto w-full max-w-screen-sm rounded-md bg-white px-6 py-10 shadow-lg'>
        <form className='space-y-8' onSubmit={handleSubmit}>
          <div className='space-y-4'>
            <h3 className='text-center text-2xl font-extrabold text-black/80'>Welcome</h3>
            <p className='text-center font-serif text-xl font-bold tracking-wide text-slate-700'> Sign in</p>
          </div>
          <div className='group relative z-0 w-full max-w-screen-sm'>
            <input
              id='email'
              name='email'
              type='email'
              placeholder=''
              onChange={handleChange}
              className={`peer block w-full appearance-none border-0 border-b-2 bg-transparent px-0 py-2.5 text-sm text-forground focus:border-primary focus:outline-none focus:ring-0 ${form.email.error ? 'border-danger-track' : 'border-divider'}`}
            />
            <label
              htmlFor='email'
              className={`absolute top-3 -z-10 origin-[0] -translate-y-6 scale-75 transform text-sm duration-300 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:start-0 peer-focus:-translate-y-6 peer-focus:scale-75 peer-focus:font-medium peer-focus:text-primary rtl:peer-focus:left-auto rtl:peer-focus:translate-x-1/4 ${form.email.error ? 'text-danger-track' : 'text-forground-100'}`}
            >
              Email address
            </label>
            {form.email.error && (
              <p className='mt-2 text-sm text-danger-track'>
                <span className='font-medium'>{form.email.error} !</span>
              </p>
            )}
          </div>
          <div className='group relative z-0 w-full'>
            <input
              id='password'
              placeholder=''
              type='password'
              name='password'
              onChange={handleChange}
              className={`peer block w-full appearance-none border-0 border-b-2 bg-transparent px-0 py-2.5 text-sm text-forground focus:border-primary focus:outline-none focus:ring-0 ${form.password.error ? 'border-danger-track' : 'border-divider'}`}
            />
            <label
              htmlFor='password'
              className={`absolute top-3 -z-10 origin-[0] -translate-y-6 scale-75 transform text-sm duration-300 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:start-0 peer-focus:-translate-y-6 peer-focus:scale-75 peer-focus:font-medium peer-focus:text-primary rtl:peer-focus:left-auto rtl:peer-focus:translate-x-1/4 ${form.password.error ? 'text-danger-track' : 'text-forground-100'}`}
            >
              Password
            </label>
            {form.password.error && (
              <p className='mt-2 text-sm text-danger-track'>
                <span className='font-medium'>{form.password.error} !</span>
              </p>
            )}
          </div>
          <div className='space-y-3'>
            <Button fullWidth shadow='sm' type='submit'>
              Login
            </Button>
            <Link
              to='/forget-password'
              className='block text-center font-sans text-sm font-semibold tracking-wide text-blue-500 underline hover:text-blue-700'
            >
              Forget Your Password?
            </Link>
          </div>
        </form>
      </div>
    </div>
  )
}
