import { useCallback, useEffect, useState } from 'react'
import { getRecordsApi } from '@src/api/endpoints'
import { toast } from 'react-toastify'
import { useAuth } from '@src/hooks'
import { Button } from '@src/components/ui/button/Button'
import { Input } from '@src/components/ui/input/Input'
import { Table, TableHead, TableRow } from '@src/components/ui/table'

export const meta = {
  roles: ['admin', 'hr', 'accounts'],
}

interface UserStats {
  workingDays: number
  checkedOutMissing: number
  checkedInMissing: number
  onLeave: number
}

interface ApiUser {
  id: number
  employeeId: string | number
  firstName: string
  lastName: string
  email: string
  phone: string | null
  teams: any[]
  stats: UserStats
  attendance: any[]
}

interface UserAttendanceStats {
  id: number
  employeeId: string
  firstName: string
  lastName: string
  email: string
  workingDays: number
  checkInMissing: number
  checkOutMissing: number
  onLeaveCount: number
}

interface PaginationData {
  page: number
  limit: number
  total: number
  lastPage: number
}

const Page = () => {
  const { user } = useAuth()
  const [loading, setLoading] = useState(false)
  const [attendanceData, setAttendanceData] = useState<UserAttendanceStats[]>([])
  const [searchParams, setSearchParams] = useState({
    query: '',
    employeeId: '',
  })
  const [pagination, setPagination] = useState<PaginationData>({
    page: 1,
    limit: 10,
    total: 0,
    lastPage: 1,
  })

  const fetchAttendanceHistory = useCallback(async (query: string = '', empId: string = '', page: number = 1) => {
    setLoading(true)
    try {
      const params: Record<string, unknown> = {
        page,
        limit: 20,
      }
      if (query) params.query = query
      if (empId) params.employeeId = empId

      const response: any = await getRecordsApi('/attendence/all-user-history', params)
      if (response.code === 200) {
        processAttendanceData(response.data)
      } else {
        toast.error('Failed to fetch attendance history')
      }
    } catch (error) {
      console.error('Error fetching attendance history:', error)
      toast.error('Error loading attendance data')
    } finally {
      setLoading(false)
    }
  }, [])

  const processAttendanceData = (data: any) => {
    const { users, pagination: paginationData } = data

    const stats: UserAttendanceStats[] =
      users?.map((user: ApiUser) => {
        return {
          id: user.id,
          employeeId: String(user.employeeId),
          firstName: user.firstName,
          lastName: user.lastName,
          email: user.email,
          workingDays: user.stats.workingDays,
          checkInMissing: user.stats.checkedInMissing,
          checkOutMissing: user.stats.checkedOutMissing,
          onLeaveCount: user.stats.onLeave,
        }
      }) || []

    setAttendanceData(stats)

    if (paginationData) {
      setPagination({
        page: paginationData.page,
        limit: paginationData.limit,
        total: paginationData.total,
        lastPage: paginationData.lastPage,
      })
    }
  }

  useEffect(() => {
    if (user?.roles) {
      fetchAttendanceHistory('', '', 1)
    }
  }, [user, fetchAttendanceHistory])

  const handleSearch = (e: any) => {
    e.preventDefault()
    fetchAttendanceHistory(searchParams.query, searchParams.employeeId, 1)
  }

  const handleInputChange = (field: string, value: string) => {
    setSearchParams((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const handlePageChange = (newPage: number) => {
    fetchAttendanceHistory(searchParams.query, searchParams.employeeId, newPage)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const tableHeadData = {
    'Employee ID': '',
    'First Name': '',
    'Last Name': '',
    Email: '',
    'Working Days': '',
    'Check-In Missing': '',
    'Check-Out Missing': '',
    'On Leave': '',
  }

  return (
    <div>
      <div className='space-y-3'>
        <div className='flex flex-row flex-wrap items-center justify-center gap-4 sm:justify-between'>
          <div>
            <form className='w-full' onSubmit={handleSearch}>
              <div className='flex w-full items-center justify-center gap-2 px-2'>
                <div>
                  <Input
                    id='searchQuery'
                    value={searchParams.query}
                    type='text'
                    name='searchQuery'
                    placeholder='Name or Email'
                    onChange={(e) => handleInputChange('query', e.target.value)}
                  />
                </div>
                <div>
                  <Input
                    id='searchEmployeeId'
                    value={searchParams.employeeId}
                    type='text'
                    name='searchEmployeeId'
                    placeholder='Employee ID'
                    onChange={(e) => handleInputChange('employeeId', e.target.value)}
                  />
                </div>
                <Button size='sm' className='mt-1.5' type='submit' disabled={loading}>
                  Search
                </Button>
              </div>
            </form>
          </div>
        </div>

        <div className='px-2 md:px-0'>
          <Table>
            <TableHead data={tableHeadData} />
            <TableRow data={attendanceData} searchQuery={''} idColumn={false}></TableRow>
          </Table>

          {attendanceData.length === 0 && !loading && <h6 className='text-center text-sm font-bold'> Empty </h6>}
        </div>

        {attendanceData.length > 0 && (
          <div className='mt-4 flex justify-center gap-2 text-white'>
            <Button
              icon={'chevron-left'}
              size='xs'
              shadow='md'
              variant='flat'
              rounded='md'
              onClick={() => handlePageChange(pagination.page - 1)}
              disabled={pagination.page === 1 || loading}
            />

            <Button
              className='cursor-default rounded border-none bg-foreground px-3 py-1 text-background transition'
              size='xs'
              shadow='md'
              variant='flat'
              rounded='full'
            >
              {pagination.page}
            </Button>

            <Button
              icon={'chevron-right'}
              size='xs'
              shadow='md'
              variant='flat'
              rounded='md'
              onClick={() => handlePageChange(pagination.page + 1)}
              disabled={pagination.page >= pagination.lastPage || loading}
            />
          </div>
        )}
      </div>
    </div>
  )
}

export default Page
