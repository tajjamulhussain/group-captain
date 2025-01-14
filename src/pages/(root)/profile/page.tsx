import { useEffect } from 'react'
import { IdCard, Mail, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useAuth } from '@src/hooks'
import { useCheckin } from '@src/hooks/useCheckin'
import dp from '@src/assets/images/dpp.webp'

const page = () => {
  const { authenticatedUser } = useAuth()
  const { userData } = useCheckin()
  const { fetchSingleRecord } = useCheckin()
  useEffect(() => {
    fetchSingleRecord(`users/${authenticatedUser?.id}`)
  }, [authenticatedUser])

  console.log(userData, 'user data state>>>>>>>>>>>>>>')

  return (
    <div className='m-auto flex w-full items-center justify-center max-sm:px-5'>
      <div className='w-full max-w-full overflow-hidden rounded-lg border border-primary-50 bg-content1 p-8 shadow-medium sm:max-w-md'>
        <div className='mb-6 flex justify-center'>
          <img src={dp} alt='Profile' className='h-32 w-32 rounded-full bg-blue-200 object-cover' />
        </div>
        <div className='mb-4 text-center'>
          <h1 className='text-xl font-semibold capitalize lg:text-2xl'>
            {authenticatedUser.firstName} {authenticatedUser.lastName}
          </h1>
          <h6 className='text-sm font-semibold'> {authenticatedUser.designation} </h6>
          {/* <div className='space-x-2'>
            <span className='font-medium max-sm:text-xs'>Employee Id:</span>
            <span className=''>{userData?.employeeId}</span>
          </div> */}
        </div>
        <div className='space-y-4'>
          <div className='flex items-center justify-between'>
            <span className='font-semibold max-sm:text-xs'>
              <IdCard className='mr-1 inline-block' /> Employee Id:
            </span>
            <span>{userData?.employeeId || '-'} </span>
          </div>
          <div className='flex items-center justify-between'>
            <span className='font-semibold max-sm:text-xs'>
              <Mail className='mr-1 inline-block' /> Email:
            </span>
            <span> {authenticatedUser.email || '-'} </span>
          </div>

          <div className='flex items-center justify-between'>
            <span className='font-semibold max-sm:text-xs'>
              <Phone className='mr-1 inline-block' /> Phone:
            </span>
            <span> {authenticatedUser.phone || '-'} </span>
          </div>
        </div>
        <div className='mt-6 text-center'>
          <Link to='/password-reset' className='font-bold underline'>
            Reset Password
          </Link>
        </div>
      </div>
    </div>
  )
}

export default page
