import { Link } from 'react-router-dom'
import { useAuth } from '@src/hooks'

const page = () => {
  const { authenticatedUser } = useAuth()
  return (
    <div className='flex min-h-screen items-center justify-center bg-[#FFFAFA]'>
      <div className='w-full max-w-md rounded-lg bg-white p-8 shadow-lg'>
        <div className='mb-6 flex justify-center'>
          <img src='https://via.placeholder.com/150' alt='Profile' className='h-32 w-32 rounded-full bg-blue-200 object-cover' />
        </div>
        <div className='mb-4 text-center'>
          <h1 className='text-2xl font-semibold capitalize text-gray-800'>
            {authenticatedUser.firstName} {authenticatedUser.lastName}
          </h1>
        </div>
        <div className='space-y-4'>
          <div className='flex justify-between'>
            <span className='font-medium text-gray-700'>Email:</span>
            <span className='text-gray-500'> {authenticatedUser.email} </span>
          </div>
          <div className='flex justify-between'>
            <span className='font-medium text-gray-700'>Role:</span>
            <span className='capitalize text-gray-500'> {authenticatedUser.role} </span>
          </div>
          <div className='flex justify-between'>
            <span className='font-medium text-gray-700'>Id:</span>
            <span className='text-gray-500'>{authenticatedUser.id}</span>
          </div>
        </div>
        <div className='mt-6 text-center'>
          <Link to='/password-reset' className='text-blue-500 underline hover:text-blue-700'>
            Reset Password
          </Link>
        </div>
      </div>
    </div>
  )
}

export default page
