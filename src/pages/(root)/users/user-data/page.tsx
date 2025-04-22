import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '@src/hooks'
import { useCheckin } from '@src/hooks/useCheckin'
import { useLeave } from '@src/hooks/useLeave'
import { useUserData } from '@src/hooks/useUserData'
import { Button } from '@src/components/ui/button'
import { Table, TableHead, TableRow } from '@src/components/ui/table'
import { Heading } from '@src/components/userData/heading/Heading'
import { UserTable } from '@src/components/userHomePage/userTable/UserTable'
import dp from '@src/assets/images/profile pic.webp'

const tableHeadData: any = {
  'Leave Type': '',
  'Start Date': '',
  'End Date': '',
  'No of Days': 0,
  'Approved By': '',
  'Rejected By': '',
  Status: '',
  Reason: '',
}
const UserData = () => {
  const { user } = useAuth()
  const userInformation = useUserData()
  const { fetchSingleRecord, userData } = useCheckin()
  const { fetchAllLeaveRecord, leaveHistory } = useLeave()

  useEffect(() => {
    fetchAllLeaveRecord(`leaves/history`)
  }, [])

  const employeeUserFilteredData =
    leaveHistory &&
    leaveHistory?.map(
      ({ id, user_id, leave_type, start_date, end_date, approved_by, rejected_by, days_requested, status, reason }) => {
        return {
          id,
          user_id,
          leave_type,
          start_date,
          end_date,
          days_requested,
          approved_by,
          rejected_by,
          status,
          reason,
        }
      },
    )

  const queryParams = new URLSearchParams(window.location.search)
  const id = queryParams.get('id')

  const filteredLeaves = employeeUserFilteredData?.filter((leave) => leave.user_id === Number(id) && leave.status === 'approved')

  const sortedData = filteredLeaves?.sort((a, b) => Number(b.id) - Number(a.id))
  console.log(sortedData)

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
                src={userData?.profile_pic || dp}
                // src={userData?.profile_pic ? `https://abend-bucket.abendltd.com/${userData.profile_pic}` : dp}
                alt='User Avatar'
                className='h-32 w-32'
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
                <div className='py-3' key={info.heading}>
                  <Heading heading={info.heading} />
                  <ul className='mt-4 grid w-full grid-cols-12 space-y-2 px-3'>
                    {info.userDetails.map((details) => (
                      <li className={`col-span-6 ${details.value ? '' : 'hidden'}`} key={details.id}>
                        <div>
                          <strong className='text-lg'> {details.name}</strong>
                          <p>
                            {(() => {
                              if (details.type === 'boolean') {
                                return details.value ? 'Allotted' : 'Not Allotted'
                              }
                              if (details.type === 'Enable Check') {
                                return details.value ? 'Enable' : 'Disabled'
                              }
                              return details.value
                            })()}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
          <UserTable />
          <div className='space-y-3 pt-3'>
            <h1 className='text-center font-primary text-lg font-bold'> Leaves Status </h1>
            <Table>
              <TableHead data={tableHeadData} />
              <TableRow data={sortedData} searchQuery={''}></TableRow>
            </Table>
          </div>
        </div>
      )}
    </div>
  )
}

export default UserData
