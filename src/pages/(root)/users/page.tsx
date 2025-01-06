import { useState } from 'react'
import { User } from 'lucide-react'
import { useAuth } from '@src/hooks'
import { useCheckin } from '@src/hooks/useCheckin'
import { NotFound } from '@src/components/pages/notFound/NotFound'
import { Button } from '@src/components/ui/button'

export default function UsersPage() {
  const { authenticatedUser } = useAuth()
  const initialFormData = {
    firstName: '',
    lastName: '',
    role: '',
    email: '',
    password: '',
  }
  const { createUser } = useCheckin()
  const [formData, setFormData] = useState(initialFormData)
  console.log(formData, 'formData')
  const handleChange = (e: any) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
  }

  const handleSubmit = (e: any) => {
    const updatedFormData = {
      ...formData,
      isCheckInEnabled: true,
    }
    createUser('users/admin', updatedFormData)

    e.preventDefault()

    if (!formData.firstName || !formData.lastName || !formData.email || !formData.password || !formData.role) {
      alert('Please fill in all fields')
      return
    }
    setFormData(initialFormData)
    console.log('Form submitted:', formData)
  }

  return (
    <div className='mx-auto w-[-webkit-fill-available] px-5'>
      {authenticatedUser.role === 'admin' ?
        <>
          <div className='space-y-7'>
            <div className='flex items-center justify-center gap-3'>
              <User />
              <h3 className='text-center font-primary text-xl font-bold'>Create User</h3>
            </div>
            <form onSubmit={handleSubmit} className='grid grid-cols-12 gap-x-1 gap-y-5'>
              <div className='col-span-12 sm:col-span-6'>
                <label htmlFor='firstName' className='block text-sm font-medium'>
                  First Name :
                </label>
                <input
                  type='text'
                  id='firstName'
                  name='firstName'
                  value={formData.firstName}
                  onChange={handleChange}
                  className='mt-1 block w-full rounded-md border px-3 py-2 shadow-sm focus:border-foreground-500 focus:outline-none'
                  placeholder='First Name'
                />
              </div>

              <div className='col-span-12 sm:col-span-6'>
                <label htmlFor='lastName' className='block text-sm font-medium'>
                  Last Name :
                </label>
                <input
                  type='text'
                  id='lastName'
                  name='lastName'
                  value={formData.lastName}
                  onChange={handleChange}
                  className='mt-1 block w-full rounded-md border px-3 py-2 shadow-sm focus:border-foreground-500 focus:outline-none'
                  placeholder='Last Name'
                />
              </div>

              <div className='col-span-12 sm:col-span-6'>
                <label htmlFor='email' className='block text-sm font-medium'>
                  Email :
                </label>
                <input
                  type='email'
                  id='email'
                  name='email'
                  value={formData.email}
                  onChange={handleChange}
                  className='mt-1 block w-full rounded-md border px-3 py-2 shadow-sm focus:border-foreground-500 focus:outline-none'
                  placeholder='Email'
                />
              </div>

              <div className='col-span-12 sm:col-span-6'>
                <label htmlFor='password' className='block text-sm font-medium'>
                  Password :
                </label>
                <input
                  type='password'
                  id='password'
                  name='password'
                  value={formData.password}
                  onChange={handleChange}
                  className='mt-1 block w-full rounded-md border px-3 py-2 shadow-sm focus:border-foreground-500 focus:outline-none'
                  placeholder='Password'
                />
              </div>

              <div className='col-span-12 sm:col-span-6'>
                <label htmlFor='role' className='block w-full text-sm font-medium'>
                  Role :
                </label>
                <select
                  id='role'
                  name='role'
                  value={formData.role}
                  onChange={handleChange}
                  className='mt-1 block w-full rounded-md border px-3 py-2 shadow-sm focus:border-foreground-500 focus:outline-none'
                >
                  <option value='' disabled>
                    Select Role
                  </option>
                  <option value='admin'>Admin</option>
                  <option value='employee'>Employee</option>
                </select>
              </div>

              <Button className='col-span-12 text-sm' fullWidth shadow='sm' type='submit' size='xs'>
                Create User
              </Button>
            </form>
          </div>
        </>
      : <NotFound />}
    </div>
  )
}
