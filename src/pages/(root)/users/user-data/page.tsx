import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '@src/hooks'
import { useCheckin } from '@src/hooks/useCheckin'
import { formatDate } from '@src/components/functions/functions'
import { Button } from '@src/components/ui/button'
import { UserTable } from '@src/components/userData/userTable/UserTable'
import dp from '@src/assets/images/dpp.webp'

const UserData = () => {
  const { user } = useAuth()

  const { fetchSingleRecord, userData } = useCheckin()

  const queryParams = new URLSearchParams(window.location.search)
  const id = queryParams.get('id')

  const userDataAcess = user?.roles.find((rol) => ['admin', 'hr', 'team', 'manager'].includes(rol.name))

  const createUserAcess = user?.roles.find((rol) => ['admin', 'hr'].includes(rol.name))

  useEffect(() => {
    fetchSingleRecord(`users/${id}`)
  }, [])

  return (
    <div>
      {userDataAcess && (
        <div className='px-4 py-8'>
          <div className='rounded-lg default:bg-white'>
            {createUserAcess && (
              <div className='flex justify-end'>
                <Link to={`/users/create-user/?id=${userData?.id}`}>
                  <Button icon='pen' />
                </Link>
              </div>
            )}

            {/* Profile Header */}
            <div className='flex items-center gap-4 py-5'>
              <img
                src={dp}
                alt='User Avatar'
                className='h-32 w-32 transform object-cover transition duration-300 hover:scale-110'
              />
              <div className=''>
                <h2 className='text-3xl font-semibold capitalize'>{userData?.first_name}</h2>
                <p className='capitalize'> {userData?.designation} </p>
                <p className='capitalize'>{userData?.department?.description && userData?.department?.description}</p>
              </div>
            </div>
            {/* User Information */}
            <div className='grid grid-cols-12 gap-5'>
              {/* Personal Information */}
              <div className='col-span-12 py-3'>
                <h3 className='bg-bla Employee statusck px-3 py-1 font-primary text-xl font-semibold text-white dark-theme:bg-white/95 dark-theme:text-black'>
                  Personal Information
                </h3>
                <div className='flex justify-center'>
                  <ul className='mt-4 grid w-full grid-cols-12 space-y-2 px-3'>
                    <li className='col-span-6'>
                      <strong className='text-lg'> Employee ID</strong>
                      <p> {userData?.employee_Id}</p>
                    </li>
                    <li className='col-span-6'>
                      <strong className='text-lg'>Phone</strong>
                      <p> {userData?.phone} </p>
                    </li>
                    <li className='col-span-6'>
                      <strong className='text-lg'>Email</strong>
                      <p> {userData?.email} </p>
                    </li>
                    <li className='col-span-6'>
                      <strong className='text-lg'>Cnic</strong>
                      <p> {userData?.cnic_number} </p>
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
                    <strong className='text-lg'>Role</strong>
                    <p> {userData?.roles[0]?.name} </p>
                  </li>
                  <li className='col-span-6'>
                    <strong className='text-lg'>Designation</strong>
                    <p> {userData?.designation} </p>
                  </li>
                  <li>
                    <strong className='text-lg'>Department:</strong>
                    <p> {userData?.department?.name} </p>
                  </li>
                </ul>
              </div>

              {/* Joining Information */}
              <div className='col-span-12 py-3'>
                <h3 className='bg-black px-3 py-1 font-primary text-xl font-semibold text-white dark-theme:bg-white/95 dark-theme:text-black'>
                  Joining Information
                </h3>
                <ul className='mt-4 grid grid-cols-12 space-y-2 px-3 capitalize'>
                  <li className='col-span-6'>
                    <strong className=''>Join Date:</strong>
                    <p> {formatDate(userData?.joining_date) || ''} </p>
                  </li>
                  <li className='col-span-6'>
                    <strong className=''>Join Date:</strong>
                    <p> {formatDate(userData?.last_date) || ''} </p>
                  </li>
                </ul>
              </div>

              {/* leaves Balance */}
              <div className='col-span-12 py-3'>
                <h3 className='bg-black px-3 py-1 font-primary text-xl font-semibold text-white dark-theme:bg-white/95 dark-theme:text-black'>
                  Leaves Balance
                </h3>
                <ul className='mt-4 grid grid-cols-12 space-y-2 px-3 capitalize'>
                  <li className='col-span-6'>
                    <strong className='text-lg'>Annual Leave Balance</strong>
                    <p> {userData?.annual_leave_balance} </p>
                  </li>
                  <li className='col-span-6'>
                    <strong className='text-lg'>Casual Leave Balance</strong>
                    <p> {userData?.casual_leave_balance} </p>
                  </li>
                </ul>
              </div>

              {/* Equipment Information */}
              <div className='col-span-12 py-3'>
                <h3 className='bg-black px-3 py-1 font-primary text-xl font-semibold text-white dark-theme:bg-white/95 dark-theme:text-black'>
                  Equipment Information
                </h3>
                <ul className='mt-4 grid grid-cols-12 space-y-2 px-3 capitalize'>
                  <li className='col-span-6 lg:col-span-4'>
                    <strong className=''>System Type</strong>
                    <p> {user?.equipment[0].type || ''} </p>
                  </li>
                  <li className='col-span-6 lg:col-span-4'>
                    <strong className=''>Brand</strong>
                    <p> {user?.equipment[0].brand || ''} </p>
                  </li>
                  <li className='col-span-6 lg:col-span-4'>
                    <strong className=''>Serial No</strong>
                    <p> {user?.equipment[0].serial_number || ''} </p>
                  </li>
                  <li className='col-span-6 lg:col-span-4'>
                    <strong className=''>Hard</strong>
                    <p> {user?.equipment[0].hard || ''} </p>
                  </li>
                  <li className='col-span-6 lg:col-span-4'>
                    <strong className=''>Ram</strong>
                    <p> {user?.equipment[0].ram || ''} </p>
                  </li>
                  <li className='col-span-6 lg:col-span-4'>
                    <strong className=''> Lcd</strong>
                    <p> {user?.equipment[0].lcd || ''} </p>
                  </li>
                  <li className='col-span-6 lg:col-span-4'>
                    <strong className=''> Lcd Serial No </strong>
                    <p> {user?.equipment[0].lcd_serial_number || ''} </p>
                  </li>
                  <li className='col-span-6 lg:col-span-4'>
                    <strong className=''>Mouse</strong>
                    <p> {user?.equipment[0].mouse || ''} </p>
                  </li>
                  <li className='col-span-6 lg:col-span-4'>
                    <strong className=''>Keyboard</strong>
                    <p> {user?.equipment[0].keyboard || ''} </p>
                  </li>
                  <li className='col-span-6 lg:col-span-4'>
                    <strong className=''>Head Phone</strong>
                    <p> {user?.equipment[0].head_phone || ''} </p>
                  </li>
                  <li className='col-span-6 lg:col-span-4'>
                    <strong className=''>Web Cam</strong>
                    <p> {user?.equipment[0].web_cam || ''} </p>
                  </li>
                </ul>
              </div>

              {/* employee status  */}

              <div className='col-span-12 py-3'>
                <h3 className='bg-black px-3 py-1 font-primary text-xl font-semibold text-white dark-theme:bg-white/95 dark-theme:text-black'>
                  Employee status
                </h3>
                <ul className='mt-4 grid grid-cols-12 space-y-2 px-3 capitalize'>
                  <li className='col-span-6'>
                    <strong className='text-lg'>Employee status:</strong>
                    <p> {userData?.employee_status} </p>
                  </li>
                  <li className='col-span-6'>
                    <strong className='text-lg'>Enable Check</strong>
                    <p> {userData?.is_check_in_enabled ? 'true' : 'false'} </p>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <UserTable />
        </div>
      )}
    </div>
  )
}

export default UserData
