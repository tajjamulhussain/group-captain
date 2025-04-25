import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '@src/hooks'
import { useCheckin } from '@src/hooks/useCheckin'
import { useLeave } from '@src/hooks/useLeave'
import { useUserData } from '@src/hooks/useUserData'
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
  Remarks: '',
}
const UserData = () => {
  const { user } = useAuth()
  const userInformation = useUserData()
  const { fetchSingleRecord, userData } = useCheckin()
  const { fetchAllLeaveRecord, leaveHistory, pagination } = useLeave()
  const [page, setPage] = useState(1)

  useEffect(() => {
    fetchAllLeaveRecord(`leaves/history/${id}?page=${page}`)
  }, [page])

  const employeeUserFilteredData =
    leaveHistory &&
    leaveHistory?.map(
      ({ id, user_id, leave_type, start_date, end_date, approved_by, rejected_by, days_requested, status, reason }) => {
        let remarks = ''
        if (approved_by) remarks += `${approved_by.first_name} ${approved_by.last_name}`
        if (rejected_by) remarks += `${rejected_by.first_name} ${rejected_by.last_name}`
        return {
          id,
          user_id,
          leave_type,
          start_date,
          end_date,
          days_requested,
          reason,
          status,
          remarks: remarks.trim(),
        }
      },
    )

  const queryParams = new URLSearchParams(window.location.search)
  const id = queryParams.get('id')

  const filteredLeaves = employeeUserFilteredData?.filter((leave) => leave.user_id === Number(id))

  const sortedData = filteredLeaves?.sort((a, b) => Number(b.id) - Number(a.id))

  const userDataAcess = user?.roles.find((rol) => ['admin', 'hr', 'team', 'manager'].includes(rol.name))

  const createUserAcess = user?.roles.find((rol) => ['admin', 'hr'].includes(rol.name))

  useEffect(() => {
    fetchSingleRecord(`users/${id}`)
  }, [])

  const totalPages = pagination?.last_page ?? 1

  const getVisiblePages = (current: number, total: number) => {
    if (total <= 3) return [...Array(total)].map((_, i) => i + 1)

    if (current <= 2) return [1, 2, 3]
    if (current >= total - 1) return [total - 2, total - 1, total]

    return [current - 1, current, current + 1]
  }

  const visiblePages = getVisiblePages(page, totalPages)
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
            <h1 className='text-center font-primary text-lg font-bold'> Leaves History </h1>
            <Table>
              <TableHead data={tableHeadData} />
              <TableRow data={sortedData} searchQuery={''}></TableRow>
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

              {visiblePages.map((pageNum) => (
                <Button
                  key={pageNum}
                  onClick={() => setPage(pageNum)}
                  className={`rounded px-3 py-1 ${page === pageNum ? 'bg-foreground text-background' : ''} border-none transition`}
                  size='xs'
                  shadow='md'
                  variant='flat'
                  rounded='full'
                >
                  {pageNum}
                </Button>
              ))}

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
          <div className='space-y-3 pt-5'>
            <h1 className='text-center font-primary text-lg font-bold'> WFH History </h1>
            <WorkFromHomeHistory />
          </div>
        </div>
      )}
    </div>
  )
}

export default UserData
