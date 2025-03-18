import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '@src/hooks'
import { useCheckin } from '@src/hooks/useCheckin'
import { useMsi } from '@src/hooks/useMsi'
import { formatDate } from '@src/components/functions/functions'
import { Button } from '@src/components/ui/button'
import { UserTable } from '@src/components/userData/userTable/UserTable'
import dp from '@src/assets/images/dpp.webp'

type UserDetail = {
  id: number
  name: string
  value: string | number | boolean | null | undefined
  type?: 'boolean' | 'equipment'
}

type UserInformationSection = {
  heading: string
  type?: 'equipment'
  userDetails: UserDetail[]
}

type UserInformationType = UserInformationSection[]

const UserData = () => {
  const { user } = useAuth()

  const { fetchSingleRecord, userData } = useCheckin()
  const { fetchSingleMsiRecord } = useMsi()

  const queryParams = new URLSearchParams(window.location.search)
  const id = queryParams.get('id')

  const userDataAcess = user?.roles.find((rol) => ['admin', 'hr', 'team', 'manager'].includes(rol.name))

  const createUserAcess = user?.roles.find((rol) => ['admin', 'hr'].includes(rol.name))

  useEffect(() => {
    fetchSingleRecord(`users/${id}`)
    fetchSingleMsiRecord(`equipments/${id}`)
  }, [])

  const userInformation: UserInformationType = [
    {
      heading: 'Personal Information',
      userDetails: [
        { id: 1, name: 'Employee Id', value: userData?.employee_Id },
        { id: 2, name: 'Phone', value: userData?.phone },
        { id: 3, name: 'Email', value: userData?.email },
        { id: 4, name: 'Cnic', value: userData?.cnic_number },
      ],
    },
    {
      heading: 'Work Information',
      userDetails: [
        { id: 1, name: 'Designation', value: userData?.designation },
        { id: 2, name: 'Department', value: userData?.department.name },
        { id: 3, name: 'Joining Date', value: formatDate(userData?.joining_date) },
        { id: 4, name: 'last Date', value: formatDate(userData?.last_date) },
      ],
    },

    {
      heading: 'Employee Status',
      userDetails: [
        { id: 1, name: ' Employee status', value: userData?.employee_status },
        { id: 2, name: 'Enable Check ', value: userData?.is_check_in_enabled },
      ],
    },
    {
      heading: 'Leaves Balance',
      userDetails: [
        { id: 1, name: 'Annual Leave Balance', value: userData?.annual_leave_balance },
        { id: 2, name: 'Casual Leave Balance', value: userData?.casual_leave_balance },
      ],
    },
    {
      heading: 'Equipment Information',
      type: 'equipment',
      userDetails: [
        { id: 1, name: 'Type', value: userData?.equipment[0]?.type },
        { id: 2, name: 'Brand', value: userData?.equipment[0]?.brand },
        { id: 3, name: 'Serial Number', value: userData?.equipment[0]?.serial_number },
        { id: 4, name: 'Ram', value: userData?.equipment[0]?.ram },
        { id: 5, name: 'Hard', value: userData?.equipment[0]?.hard },
        { id: 6, name: 'Lcd', value: userData?.equipment[0]?.lcd, type: 'boolean' },
        { id: 7, name: 'Lcd Serial Number', value: userData?.equipment[0]?.lcd_serial_number },
        { id: 8, name: 'Head Phone', value: userData?.equipment[0]?.head_phone, type: 'boolean' },
        { id: 9, name: 'Mouse', value: userData?.equipment[0]?.mouse, type: 'boolean' },
        { id: 10, name: 'Keyboard', value: userData?.equipment[0]?.keyboard, type: 'boolean' },
        { id: 11, name: 'WebCam', value: userData?.equipment[0]?.web_cam, type: 'boolean' },
      ],
    },
  ]
  console.log('userData', userData)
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
                <h2 className='text-3xl font-semibold capitalize'>
                  {userData?.first_name} {userData?.last_name}
                </h2>
                <p className='capitalize'> {userData?.designation} </p>
                <p className='capitalize'>{userData?.department?.description && userData?.department?.description}</p>
              </div>
            </div>
            {/* User Information */}
            <div className=''>
              {/* Personal Information */}
              {userInformation.map((info) => (
                <div className='py-3'>
                  <h3 className='bg-black px-3 py-1 font-primary text-xl font-semibold text-white dark-theme:bg-white/95 dark-theme:text-black'>
                    {info.heading}
                  </h3>

                  <ul className='mt-4 grid w-full grid-cols-12 space-y-2 px-3'>
                    {info.userDetails.map((details) => (
                      <li className='col-span-6'>
                        <strong className='text-lg'> {details.name}</strong>
                        <p>
                          {details.type === 'boolean' ?
                            details.value ?
                              'Allotted'
                            : 'Not Allotted'
                          : details.value || '-'}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
          <UserTable />
        </div>
      )}
    </div>
  )
}

export default UserData
