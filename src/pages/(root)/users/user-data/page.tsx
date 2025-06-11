import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '@src/hooks'
import { useCheckin } from '@src/hooks/useCheckin'
import { useEmpFeature } from '@src/hooks/useEmpFeature'
import { useLeave } from '@src/hooks/useLeave'
import { usePerformance } from '@src/hooks/usePerformance'
import { useUserData } from '@src/hooks/useUserData'
import OverallPerformance from '@src/components/progressReport/overallPerformance/OverallPerformance'
import { Button } from '@src/components/ui/button'
import { Table, TableHead, TableRow } from '@src/components/ui/table'
import { Heading } from '@src/components/userData/heading/Heading'
import { UserTable } from '@src/components/userHomePage/userTable/UserTable'
import { WorkFromHomeHistory } from '@src/components/workFromHomeApproval/workFromHomeTable/WorkFromHomeHistory'
import dp from '@src/assets/images/profile pic.webp'

const tableHeadData: any = {
  'Leave Type': '',
  'Start Date': '',
  'End Date': '',
  'No of Days': 0,
  Reason: '',
  Status: '',
  'Created At': '',
  Remarks: '',
}
const UserData = () => {
  const { user } = useAuth()
  const userInformation = useUserData()
  const { fetchSingleRecord, userData } = useCheckin()
  const { fetchUsersLeaveRecords, userHistory, pagination } = useLeave()
  const [page, setPage] = useState(1)

  const queryParams = new URLSearchParams(window.location.search)
  const id = queryParams.get('id')

  const { fetchEmpFeature, singlEmpFeature } = useEmpFeature()

  useEffect(() => {
    if (id) fetchEmpFeature(`employment-history/${id}`)
  }, [id])

  const { PerformanceRecord, fetchAllPerformanceRecord } = usePerformance()
  useEffect(() => {
    fetchAllPerformanceRecord(`progress/${id}`)
  }, [])

  useEffect(() => {
    fetchUsersLeaveRecords(`leaves/history/${id}?page=${page}`)
  }, [page])

  console.log('userInformation', userInformation)

  const leavesData =
    userHistory &&
    userHistory?.map(
      ({
        id,
        user_id,
        leave_type,
        start_date,
        end_date,
        approved_by,
        rejected_by,
        days_requested,
        leave_duration,
        status,
        reason,
        created_at,
      }) => {
        let remarks = ''
        if (approved_by) remarks += `${approved_by.first_name} ${approved_by.last_name}`
        if (rejected_by) remarks += `${rejected_by.first_name} ${rejected_by.last_name}`
        const formatDate = (dateStr: string) => {
          const date = new Date(dateStr)
          const weekday = date.toLocaleDateString('en-US', { weekday: 'long' })
          const day = date.getDate()
          const month = date.toLocaleDateString('en-US', { month: 'long' })
          const year = date.getFullYear()
          return `${weekday} ${day}, ${month} ${year}`
        }
        return {
          id,
          user_id,
          leave_type,
          start_date: formatDate(start_date),
          end_date: formatDate(end_date),
          days_requested: leave_duration === 0.5 ? '0.5' : days_requested,
          reason,
          status,
          created_at: formatDate(created_at),
          remarks: remarks.trim(),
        }
      },
    )

  const userDataAcess = user?.roles.find((rol) => ['admin', 'hr', 'team', 'manager'].includes(rol.name))

  const createUserAcess = user?.roles.find((rol) => ['admin', 'hr'].includes(rol.name))

  useEffect(() => {
    fetchSingleRecord(`users/${id}`)
  }, [])
  // const employementHistory = {}
  const totalPages = pagination?.last_page ?? 1
  console.log('empFeature', singlEmpFeature)
  console.log('userInformation', userInformation)
  return (
    <div>
      {userDataAcess && (
        <div className='px-4 py-8'>
          <div className='rounded-lg default:bg-white'>
            {createUserAcess && (
              <div className='flex justify-end gap-2'>
                <Link className='' to={`/users/create-user/?id=${userData?.id}`}>
                  <Button iconPlacement='end' icon='pen' iconSize={10}>
                    Update User
                  </Button>
                </Link>
                <Link to={`/users/add-employement-feature/${userData?.id}`}>
                  <Button iconPlacement='end' icon='plus'>
                    Employement Form
                  </Button>
                </Link>
              </div>
            )}

            {/* Profile Header */}
            <div className='flex items-center gap-4 px-3 py-5 md:px-0'>
              <img src={userData?.profile_pic || dp} alt='User Avatar' className='h-32 w-32 object-cover' />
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

                  <ul className='mt-4 grid w-full grid-cols-12 gap-3 px-3'>
                    {info.heading !== 'Employment History' && info.heading !== 'Employment Performance' ?
                      info.userDetails.map((details) => (
                        <li
                          className={`col-span-6 ${details.name === 'Team Name' || details.name === 'Team Lead' || details.name === 'Manager' ? 'capitalize' : ''} ${details.value || details.value === 0 || details.name === 'Team Name' || details.name === 'Team Lead' || details.name === 'Manager' ? '' : 'hidden'}`}
                          key={details.id}
                        >
                          <div>
                            <strong className='text-lg'> {details.name}</strong>
                            <p className='break-words'>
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
                      ))
                    : info.heading === 'Employment History' ?
                      <div className='col-span-12'>
                        <div className={`grid grid-cols-12 gap-4 ${singlEmpFeature?.length && 'border-b'} py-2`}>
                          {info.heading === 'Employment History' &&
                            info.userDetails.map((details) => (
                              <li className={`col-span-6`} key={details.id}>
                                <div>
                                  <strong className='text-lg'> {details.name}</strong>
                                  <p className='break-words'>
                                    {(() => {
                                      return details.value
                                    })()}
                                  </p>
                                </div>
                              </li>
                            ))}
                        </div>
                        {singlEmpFeature &&
                          singlEmpFeature?.map((itemlist, index) => (
                            <div
                              className={`col-span-12 grid grid-cols-12 gap-4 py-2 ${singlEmpFeature.length > 1 && index - 1 ? 'border-b' : ''}`}
                              key={index}
                            >
                              {/* <div className='col-span-12 gap-4'>
                            <p>{index + 1}</p>
                          </div> */}
                              <div className='col-span-12 grid grid-cols-12 gap-3'>
                                <div className='col-span-6'>
                                  <strong className='text-lg'>Designation</strong>
                                  <p>{itemlist?.designation || '-'}</p>
                                </div>
                                <div className='col-span-6'>
                                  <strong className='text-lg'>Employment Type</strong>
                                  <p>{itemlist?.employment_type || '-'}</p>
                                </div>
                                <div className='col-span-6'>
                                  <strong className='text-lg'>Start Date</strong>
                                  <p>{itemlist?.start_date || '-'}</p>
                                </div>
                                <div className='col-span-6'>
                                  <strong className='text-lg'>End Date</strong>
                                  <p>{itemlist?.end_date || '-'}</p>
                                </div>
                              </div>
                            </div>
                          ))}
                      </div>
                    : info.heading === 'Employment Performance' ?
                      <OverallPerformance score={(PerformanceRecord?.finalScore as number) || 0} />
                    : ''}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <UserTable />
          <div className='space-y-3 pt-3'>
            <h1 className='text-center font-primary text-lg font-bold'> Leaves History </h1>
            <Table>
              <TableHead data={tableHeadData} />
              <TableRow data={leavesData} searchQuery={''} rowClickNavigatePath={'/leaves/update-leave'}></TableRow>
            </Table>
            <div className='mt-4 flex justify-center gap-2 text-white'>
              <Button
                icon={'chevron-left'}
                size='xs'
                shadow='md'
                variant='flat'
                rounded='md'
                onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
                disabled={page === 1}
              />

              <Button
                className={`cursor-default rounded border-none bg-foreground px-3 py-1 text-background transition`}
                size='xs'
                shadow='md'
                variant='flat'
                rounded='full'
              >
                {pagination?.current_page}
              </Button>

              <Button
                icon={'chevron-right'}
                size='xs'
                shadow='md'
                variant='flat'
                rounded='md'
                onClick={() => setPage((prev) => Math.min(prev + 1, totalPages))}
                disabled={page === totalPages}
              />
            </div>
          </div>
          <div className='space-y-3 pt-3'>
            <h1 className='text-center font-primary text-lg font-bold'> WFH History </h1>
            <WorkFromHomeHistory />
          </div>
        </div>
      )}
    </div>
  )
}

export default UserData
