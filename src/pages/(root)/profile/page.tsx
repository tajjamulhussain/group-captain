import { useEffect } from 'react'
import { useAuth } from '@src/hooks'
import { useCheckin } from '@src/hooks/useCheckin'
import { formatDate } from '@src/components/functions/functions'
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

const Page = () => {
  const { user } = useAuth()
  const { fetchSingleRecord } = useCheckin()

  useEffect(() => {
    if (user?.id) {
      fetchSingleRecord(`users/${user.id}`)
    }
  }, [])

  const personalInformation: UserInformationType = [
    {
      heading: 'Personal Information',
      userDetails: [
        { id: 1, name: 'Employee Id', value: user?.employeeId },
        { id: 2, name: 'Phone', value: user?.phone },
        { id: 3, name: 'Email', value: user?.email },
        { id: 4, name: 'Cnic', value: user?.cnicNumber },
      ],
    },
    {
      heading: 'Work Information',
      userDetails: [
        { id: 1, name: 'Designation', value: user?.designation },
        { id: 2, name: 'Department', value: user?.department?.name },
        { id: 3, name: 'Joining Date', value: formatDate(user?.joiningDate) },
      ],
    },
    {
      heading: 'Equipment Information',
      type: 'equipment',
      userDetails: [
        { id: 1, name: 'Type', value: user?.equipment[0]?.type },
        { id: 2, name: 'Brand', value: user?.equipment[0]?.brand },
        { id: 3, name: ' Serial Number', value: user?.equipment[0]?.serial_number },
        { id: 4, name: 'Ram', value: user?.equipment[0]?.ram },
        { id: 5, name: 'Hard', value: user?.equipment[0]?.hard },
        { id: 6, name: 'Lcd', value: user?.equipment[0]?.lcd, type: 'boolean' },
        { id: 7, name: 'Lcd Serial Number', value: user?.equipment[0]?.lcd_serial_number },
        { id: 8, name: 'Head Phone', value: user?.equipment[0]?.head_phone, type: 'boolean' },
        { id: 9, name: 'Mouse', value: user?.equipment[0]?.mouse, type: 'boolean' },
        { id: 10, name: 'Keyboard', value: user?.equipment[0]?.keyboard, type: 'boolean' },
        { id: 11, name: 'WebCam', value: user?.equipment[0]?.web_cam, type: 'boolean' },
      ],
    },
  ]

  if (!user) {
    return <div>Loading...</div> // Add a loading state
  }

  return (
    <div className='rounded-lg default:bg-white'>
      {/* Profile Header */}
      <div className='flex items-center gap-4 py-5'>
        <img
          src={dp}
          alt={`${user.firstName} ${user.lastName}'s Avatar`}
          className='h-32 w-32 transform object-cover transition duration-300 hover:scale-110'
        />
        <div>
          <h2 className='text-3xl font-semibold capitalize'>
            {user.firstName} {user.lastName}
          </h2>
          <p className='capitalize'>{user.designation}</p>
        </div>
      </div>

      <div className=''>
        {personalInformation.map((info) => (
          <div key={info.heading} className='space-y-4 py-3'>
            <h3 className='bg-black px-3 py-1 font-primary text-xl font-semibold text-white dark-theme:bg-white/95 dark-theme:text-black'>
              {info.heading}
            </h3>
            <ul className='grid grid-cols-12 gap-5'>
              {info.userDetails.map((detail) => (
                <li className={`col-span-6 space-y-2 lg:col-span-4`}>
                  <strong className='text-lg'>{detail.name}</strong>
                  <p>
                    {detail.type === 'boolean' ?
                      detail.value ?
                        'Allotted'
                      : 'Not Allotted'
                    : detail.value || '-'}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Page
