import { ChangeEvent, FormEvent, useState } from 'react'
import { Button } from '@src/components/ui/button'

export default function Login() {
  const [form, setForm] = useState<{ email: string; password: string }>({ email: '', password: '' })

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setForm({ ...form, [name]: value })
  }
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
  }

  return (
    <div className='flex h-dvh w-full items-center justify-between'>
      <div className='bg-background-accent-200 shadow-large mx-auto w-full max-w-screen-sm rounded-md px-6 py-10'>
        <form className='space-y-8' onSubmit={handleSubmit}>
          <div className='group relative z-0 w-full max-w-screen-sm'>
            <input
              required
              id='email'
              name='email'
              type='email'
              placeholder=''
              onChange={handleChange}
              className='border-divider focus:border-primary text-forground peer block w-full appearance-none border-0 border-b-2 bg-transparent px-0 py-2.5 text-sm focus:outline-none focus:ring-0'
            />
            <label
              htmlFor='email'
              className='peer-focus:text-primary text-forground-100 absolute top-3 -z-10 origin-[0] -translate-y-6 scale-75 transform text-sm duration-300 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:start-0 peer-focus:-translate-y-6 peer-focus:scale-75 peer-focus:font-medium rtl:peer-focus:left-auto rtl:peer-focus:translate-x-1/4'
            >
              Email address
            </label>
          </div>
          <div className='group relative z-0 w-full'>
            <input
              required
              id='password'
              placeholder=''
              type='password'
              name='password'
              onChange={handleChange}
              className='border-divider focus:border-primary text-forground peer block w-full appearance-none border-0 border-b-2 bg-transparent px-0 py-2.5 text-sm focus:outline-none focus:ring-0'
            />
            <label
              htmlFor='password'
              className='peer-focus:text-primary text-forground-100 absolute top-3 -z-10 origin-[0] -translate-y-6 scale-75 transform text-sm duration-300 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:start-0 peer-focus:-translate-y-6 peer-focus:scale-75 peer-focus:font-medium rtl:peer-focus:translate-x-1/4'
            >
              Password
            </label>
          </div>

          <Button fullWidth shadow='sm' type='submit'>
            Login
          </Button>
        </form>
      </div>
    </div>
  )
}
