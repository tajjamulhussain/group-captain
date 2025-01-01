import { useState } from 'react'
import { useAuth } from '@src/hooks'
import { useCheckin } from '@src/hooks/useCheckin'
import { NotFound } from '@src/components/pages/notFound/NotFound'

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
    <div className='mx-auto w-[-webkit-fill-available] max-w-[50%]'>
      {authenticatedUser.role === 'admin' ?
        <>
          <div className=''>
            <h3 className='text-center text-lg font-bold'> Create User </h3>
            <form onSubmit={handleSubmit} className='space-y-4'>
              <div>
                <label htmlFor='firstName' className='block text-sm font-medium text-gray-700'>
                  First Name :
                </label>
                <input
                  type='text'
                  id='firstName'
                  name='firstName'
                  value={formData.firstName}
                  onChange={handleChange}
                  className='mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500'
                  placeholder='Enter your first name'
                />
              </div>

              <div>
                <label htmlFor='lastName' className='block text-sm font-medium text-gray-700'>
                  Last Name :
                </label>
                <input
                  type='text'
                  id='lastName'
                  name='lastName'
                  value={formData.lastName}
                  onChange={handleChange}
                  className='mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500'
                  placeholder='Enter your last name'
                />
              </div>

              <div>
                <label htmlFor='role' className='block text-sm font-medium text-gray-700'>
                  Role :
                </label>
                <select
                  id='role'
                  name='role'
                  value={formData.role}
                  onChange={handleChange}
                  className='mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500'
                >
                  <option value='' disabled>
                    Select Role
                  </option>
                  <option value='admin'>Admin</option>
                  <option value='employee'>Employee</option>
                </select>
              </div>

              <div>
                <label htmlFor='email' className='block text-sm font-medium text-gray-700'>
                  Email :
                </label>
                <input
                  type='email'
                  id='email'
                  name='email'
                  value={formData.email}
                  onChange={handleChange}
                  className='mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500'
                  placeholder='Enter your email'
                />
              </div>

              <div>
                <label htmlFor='password' className='block text-sm font-medium text-gray-700'>
                  Password :
                </label>
                <input
                  type='password'
                  id='password'
                  name='password'
                  value={formData.password}
                  onChange={handleChange}
                  className='mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500'
                  placeholder='Enter your password'
                />
              </div>

              <button
                type='submit'
                className='w-full rounded-md bg-blue-500 py-2 text-white hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500'
              >
                Submit
              </button>
            </form>
          </div>
        </>
      : <NotFound />}
    </div>
  )
}
