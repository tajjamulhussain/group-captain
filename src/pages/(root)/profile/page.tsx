import { useEffect } from 'react'
import { useAuth } from '@src/hooks'
import { useCheckin } from '@src/hooks/useCheckin'
import { formatDate } from '@src/components/functions/functions'
import dp from '@src/assets/images/dpp.webp'

const page = () => {
  const { user } = useAuth()

  const { fetchSingleRecord } = useCheckin()

  useEffect(() => {
    fetchSingleRecord(`users/${user?.id}`)
  }, [user])

  return (
    <>
      {/*  */}
      <div className='rounded-lg default:bg-white'>
        {/* Profile Header */}
        <div className='flex items-center gap-4 py-5'>
          <img src={dp} alt='User Avatar' className='h-32 w-32 transform object-cover transition duration-300 hover:scale-110' />
          <div className=''>
            <h2 className='text-3xl font-semibold capitalize'>
              {user?.firstName} {user?.lastName}
            </h2>
            <p className='capitalize'> {user?.designation} </p>
          </div>
        </div>
        {/* User Information */}
        <div className='grid grid-cols-12 gap-5'>
          {/* Personal Information */}
          <div className='col-span-12 py-3'>
            <h3 className='bg-black px-3 py-1 font-primary text-xl font-semibold text-white dark-theme:bg-white/95 dark-theme:text-black'>
              Personal Information
            </h3>
            <div className='flex justify-center'>
              <ul className='mt-4 grid w-full grid-cols-12 space-y-2 px-3'>
                <li className='col-span-6'>
                  <strong className='text-lg'> Employee ID</strong>
                  <p> {user?.employeeId || '-'}</p>
                </li>
                <li className='col-span-6'>
                  <strong className='text-lg'>Phone</strong>
                  <p> {user?.phone || '-'} </p>
                </li>
                <li className='col-span-6'>
                  <strong className='text-lg'>Email</strong>
                  <p> {user?.email || '-'} </p>
                </li>
                <li className='col-span-6'>
                  <strong className='text-lg'>Cnic</strong>
                  <p> {user?.cnicNumber || '-'} </p>
                </li>
              </ul>
            </div>
          </div>

          {/* Work Information */}
          <div className='col-span-12 py-3'>
            <h3 className='bg-black px-3 py-1 font-primary text-xl font-semibold text-white dark-theme:bg-white/95 dark-theme:text-black'>
              Work Information
            </h3>
            <ul className='mt-4 grid grid-cols-12 space-y-2 px-3 capitalize'>
              <li className='col-span-6'>
                <strong className='text-lg'>Designation</strong>
                <p> {user?.designation || '-'} </p>
              </li>
              <li className='col-span-6'>
                <strong className='text-lg'>Department</strong>
                <p> {user?.department.name || '-'} </p>
              </li>
              <li className='col-span-6'>
                <strong className='text-lg'>Joining Date</strong>
                <p> {formatDate(user?.joiningDate) || '-'} </p>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </>
  )
}

export default page
