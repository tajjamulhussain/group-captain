import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { determineRole } from '@src/constants/determineRole'
import { useAuth } from '@src/hooks'
import { useCheckin } from '@src/hooks/useCheckin'
import { useLeave } from '@src/hooks/useLeave'
import { Button } from '@src/components/ui/button'
import { Table, TableHead, TableRow } from '@src/components/ui/table'
import dp from '@src/assets/images/dpp.webp'

const UserData = () => {
  const { authenticatedUser } = useAuth()
  const { fetchAllRecord, fetchSingleRecord, userData } = useCheckin()
  const { myLeaves } = useLeave()

  const queryParams = new URLSearchParams(window.location.search)
  const id = queryParams.get('id')

  const role = determineRole(authenticatedUser.roles || [])

  useEffect(() => {
    fetchAllRecord(`users/history/${id}`)
    fetchSingleRecord(`users/${id}`)
  }, [])

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    const day = date.getDate()
    const month = date.toLocaleString('default', { month: 'long' })
    const year = date.getFullYear()
    return `${day} ${month} ${year}`
  }
  console.log('userdataaaa', userData)
  const tableHeadData = {
    Date: '',
    Day: '',
    'Check In': '',
    'Check Out': '',
    'Break Out': '',
    'Break In': '',
    'Total Break Time': '',
    'Worked Hrs': '',
    'Office Hrs': '',
    Reason: '',
    Remarks: '',
  }

  const DEFAULT_VALUE = '-'

  const employeeUserFilteredData =
    myLeaves?.map(({ check_in_time, check_out_time }) => {
      // Handle undefined check_in_time and check_out_time
      const checkInDate = check_in_time ? new Date(check_in_time) : null
      const checkOutDate = check_out_time ? new Date(check_out_time) : null

      // Extract date, day, and time from check_in_time (if available)
      const date = checkInDate ? checkInDate.toISOString().split('T')[0] : ''
      const day = checkInDate ? checkInDate.toLocaleString('en-US', { weekday: 'long', timeZone: 'UTC' }) : ''
      const checkInTime =
        checkInDate ?
          `${String(checkInDate.getUTCHours()).padStart(2, '0')}:${String(checkInDate.getUTCMinutes()).padStart(2, '0')}`
        : ''
      const checkOutTime =
        checkOutDate ?
          `${String(checkOutDate.getUTCHours()).padStart(2, '0')}:${String(checkOutDate.getUTCMinutes()).padStart(2, '0')}`
        : ''

      let workedHrs = DEFAULT_VALUE
      if (checkInDate && checkOutDate) {
        const diffInMs = checkOutDate.getTime() - checkInDate.getTime()
        const diffInHrs = Math.floor(diffInMs / (1000 * 60 * 60))
        const diffInMins = Math.floor((diffInMs % (1000 * 60 * 60)) / (1000 * 60))
        workedHrs = `${diffInHrs}:${String(diffInMins).padStart(2, '0')}`
      }

      return {
        id: '',
        Date: date,
        Day: day,
        'Check In': checkInTime,
        'Check Out': checkOutTime,
        'Break Out': DEFAULT_VALUE,
        'Break In': DEFAULT_VALUE,
        'Total Break Time': DEFAULT_VALUE,
        'Worked Hrs': workedHrs,
        'Office Hrs': DEFAULT_VALUE,
        Reason: DEFAULT_VALUE,
        Remarks: DEFAULT_VALUE,
      }
    }) || [] // Fallback to an empty array if myLeaves is undefined

  console.log('employeeUserFilteredData >>>>>', employeeUserFilteredData)
  return (
    <div>
      {role === 'admin' && (
        <div className='px-4 py-8'>
          <div className='rounded-lg default:bg-white'>
            <div className='flex justify-end'>
              <Link to={`/users/create-user/?id=${userData?.id}`}>
                <Button icon='pen' />
              </Link>
            </div>
            {/* Profile Header */}
            <div className='flex items-center gap-4 py-5'>
              <img
                src={dp}
                alt='User Avatar'
                className='h-32 w-32 transform object-cover transition duration-300 hover:scale-110'
              />
              <div className=''>
                <h2 className='text-3xl font-semibold capitalize'>
                  {userData?.first_name || userData?.firstName} {userData?.lastName}
                </h2>
                <p className='capitalize'> {userData?.designation} </p>
                <p className='capitalize'>{userData?.department?.description && userData?.department?.description}</p>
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
                      <p> {userData?.employee_id}</p>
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
                  <li>
                    <strong className='text-lg'>Enable Check</strong>
                    <p> {userData?.is_check_in_enabled ? 'true' : 'false'} </p>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/*  user check-in check-out table */}
          <div>
            <Table>
              <TableHead data={tableHeadData} />
              {myLeaves.length === 0 && <h6 className='ml-4 text-sm font-bold'> Empty</h6>}
              <TableRow data={employeeUserFilteredData} searchQuery={''}></TableRow>
            </Table>
          </div>
        </div>
      )}
    </div>
  )
}

export default UserData
