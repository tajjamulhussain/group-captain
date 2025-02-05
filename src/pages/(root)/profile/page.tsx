import { useEffect } from 'react'
import { departmentIdData } from '@src/constants/data'
// import { IdCard, Mail, Phone } from 'lucide-react'
// import { Link } from 'react-router-dom'
import { useAuth } from '@src/hooks'
import { useCheckin } from '@src/hooks/useCheckin'
import dp from '@src/assets/images/dpp.webp'

const page = () => {
  const { authenticatedUser } = useAuth()
  console.log('auth user', authenticatedUser)

  const { fetchSingleRecord } = useCheckin()

  useEffect(() => {
    fetchSingleRecord(`users/${authenticatedUser?.id}`)
  }, [authenticatedUser])

  const formatDate = (dateString: any) => {
    const date = new Date(dateString)
    const day = date.getDate()
    const month = date.toLocaleString('default', { month: 'long' })
    const year = date.getFullYear()
    return `${day} ${month} ${year}`
  }

  const departmentName = departmentIdData.find((department) => department.id === authenticatedUser.departmentId)?.name || '-'
  return (
    <>
      {/*  */}
      <div className='rounded-lg default:bg-white'>
        {/* Profile Header */}
        <div className='flex items-center gap-4 py-5'>
          <img src={dp} alt='User Avatar' className='h-32 w-32 transform object-cover transition duration-300 hover:scale-110' />
          <div className=''>
            <h2 className='text-3xl font-semibold capitalize'>
              {authenticatedUser?.firstName} {authenticatedUser?.lastName}
            </h2>
            <p className='capitalize'> {authenticatedUser?.designation} </p>
            {/* <p className='capitalize'>description description description description </p> */}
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
                  <p> {authenticatedUser.employeeId || '-'}</p>
                </li>
                <li className='col-span-6'>
                  <strong className='text-lg'>Phone</strong>
                  <p> {authenticatedUser.phone || '-'} </p>
                </li>
                <li className='col-span-6'>
                  <strong className='text-lg'>Email</strong>
                  <p> {authenticatedUser?.email || '-'} </p>
                </li>
                <li className='col-span-6'>
                  <strong className='text-lg'>Cnic</strong>
                  <p> {authenticatedUser?.cnicNumber || '-'} </p>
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
                <p> {authenticatedUser.designation || '-'} </p>
              </li>
              <li className='col-span-6'>
                <strong className='text-lg'>Department</strong>
                <p> {departmentName || '-'} </p>
              </li>
              <li className='col-span-6'>
                <strong className='text-lg'>Joining Date</strong>
                <p> {formatDate(authenticatedUser.joiningDate) || '-'} </p>
              </li>
              {/* <li className='col-span-6'>
                <strong className='text-lg'>Last Date</strong>
                <p> {formatDate(authenticatedUser.lastDate) || '-'} </p>
              </li> */}
            </ul>
          </div>
        </div>
      </div>
    </>
  )
}

export default page
{
  /* <div className='m-auto flex w-full justify-center max-sm:px-5'>
        <div className='w-full max-w-full overflow-hidden rounded-lg border border-primary-50 bg-content1 p-8 shadow-medium sm:max-w-md'>
          <div className='mb-6 flex justify-center'>
            <img src={dp} alt='Profile' className='h-32 w-32 rounded-full bg-blue-200 object-cover' />
          </div>
          <div className='mb-4 text-center'>
            <h1 className='text-xl font-semibold capitalize lg:text-2xl'>
              {authenticatedUser.firstName} {authenticatedUser.lastName}
            </h1>
            <h6 className='text-sm font-semibold'> {authenticatedUser.designation} </h6>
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
      </div> */
}
