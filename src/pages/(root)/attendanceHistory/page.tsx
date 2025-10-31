import { useCallback, useEffect, useState } from 'react'
import { getRecordsApi } from '@src/api/endpoints'
import { Printer } from 'lucide-react'
import DatePicker from 'react-datepicker'
import 'react-datepicker/dist/react-datepicker.css'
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
  const [printLoading, setPrintLoading] = useState(false)
  const [attendanceData, setAttendanceData] = useState<UserAttendanceStats[]>([])
  const [searchParams, setSearchParams] = useState({
    query: '',
    employeeId: '',
    month: '',
  })
  const [pagination, setPagination] = useState<PaginationData>({
    page: 1,
    limit: 10,
    total: 0,
    lastPage: 1,
  })

  const fetchAttendanceHistory = useCallback(
    async (query: string = '', empId: string = '', page: number = 1, month: string = '') => {
      setLoading(true)
      try {
        const params: Record<string, unknown> = {
          page,
          limit: 20,
        }
        if (query) params.query = query
        if (empId) params.employeeId = empId
        if (month) params.month = month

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
    },
    [],
  )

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
      fetchAttendanceHistory('', '', 1, '')
    }
  }, [user, fetchAttendanceHistory])

  const handleSearch = (e: any) => {
    e.preventDefault()
    fetchAttendanceHistory(searchParams.query, searchParams.employeeId, 1, searchParams.month)
  }

  const handleInputChange = (field: string, value: string) => {
    setSearchParams((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const handlePageChange = (newPage: number) => {
    fetchAttendanceHistory(searchParams.query, searchParams.employeeId, newPage, searchParams.month)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleMonthChange = (date: Date | null) => {
    if (date) {
      const year = date.getFullYear()
      const month = String(date.getMonth() + 1).padStart(2, '0')
      const monthString = `${year}-${month}`
      setSearchParams((prev) => ({
        ...prev,
        month: monthString,
      }))
      // Fetch immediately when month changes
      fetchAttendanceHistory(searchParams.query, searchParams.employeeId, 1, monthString)
    } else {
      setSearchParams((prev) => ({
        ...prev,
        month: '',
      }))
      // Fetch immediately when month is cleared
      fetchAttendanceHistory(searchParams.query, searchParams.employeeId, 1, '')
    }
  }

  const handlePrint = async () => {
    setPrintLoading(true)
    try {
      const response: any = await getRecordsApi('/attendence/print-all-user-history')
      if (response.code === 200) {
        const printData = response.data.users?.map((user: ApiUser) => ({
          id: user.id,
          employeeId: String(user.employeeId),
          firstName: user.firstName,
          lastName: user.lastName,
          email: user.email,
          workingDays: user.stats.workingDays,
          checkInMissing: user.stats.checkedInMissing,
          checkOutMissing: user.stats.checkedOutMissing,
          onLeaveCount: user.stats.onLeave,
        }))

        openPrintWindow(printData || [])
      } else {
        toast.error('Failed to fetch print data')
      }
    } catch (error) {
      console.error('Error fetching print data:', error)
      toast.error('Error loading print data')
    } finally {
      setPrintLoading(false)
    }
  }

  const openPrintWindow = (data: UserAttendanceStats[]) => {
    const currentDate = new Date().toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })

    // Create print content
    const printContent = `
      <div style="font-family: Arial, sans-serif; padding: 20px;">
        <h1 style="text-align: center; margin-bottom: 10px;">Attendance History Report</h1>
        <p style="text-align: center; margin-bottom: 30px; color: #666;">Generated on: ${currentDate}</p>
        
        <div style="margin-top: 30px; padding: 15px; background-color: #f0f0f0; border-radius: 5px;">
          <h3 style="margin-top: 0;">Summary</h3>
          <p><strong>Total Users:</strong> ${data.length}</p>
          <p><strong>Total Working Days:</strong> ${data.reduce((sum, u) => sum + u.workingDays, 0)}</p>
          <p><strong>Total Check-In Missing:</strong> ${data.reduce((sum, u) => sum + u.checkInMissing, 0)}</p>
          <p><strong>Total Check-Out Missing:</strong> ${data.reduce((sum, u) => sum + u.checkOutMissing, 0)}</p>
          <p><strong>Total On Leave:</strong> ${data.reduce((sum, u) => sum + u.onLeaveCount, 0)}</p>
        </div>

        <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
          <thead>
            <tr>
              <th style="border: 1px solid #ddd; padding: 12px; background-color: #4a5568; color: white;">Employee ID</th>
              <th style="border: 1px solid #ddd; padding: 12px; background-color: #4a5568; color: white;">First Name</th>
              <th style="border: 1px solid #ddd; padding: 12px; background-color: #4a5568; color: white;">Last Name</th>
              <th style="border: 1px solid #ddd; padding: 12px; background-color: #4a5568; color: white;">Email</th>
              <th style="border: 1px solid #ddd; padding: 12px; background-color: #4a5568; color: white;">Working Days</th>
              <th style="border: 1px solid #ddd; padding: 12px; background-color: #4a5568; color: white;">Check-In Missing</th>
              <th style="border: 1px solid #ddd; padding: 12px; background-color: #4a5568; color: white;">Check-Out Missing</th>
              <th style="border: 1px solid #ddd; padding: 12px; background-color: #4a5568; color: white;">On Leave</th>
            </tr>
          </thead>
          <tbody>
            ${data
              .map(
                (item, index) => `
              <tr style="${index % 2 === 0 ? 'background-color: #f8f9fa;' : ''}">
                <td style="border: 1px solid #ddd; padding: 12px;">${item.employeeId}</td>
                <td style="border: 1px solid #ddd; padding: 12px;">${item.firstName}</td>
                <td style="border: 1px solid #ddd; padding: 12px;">${item.lastName}</td>
                <td style="border: 1px solid #ddd; padding: 12px;">${item.email}</td>
                <td style="border: 1px solid #ddd; padding: 12px;">${item.workingDays}</td>
                <td style="border: 1px solid #ddd; padding: 12px;">${item.checkInMissing}</td>
                <td style="border: 1px solid #ddd; padding: 12px;">${item.checkOutMissing}</td>
                <td style="border: 1px solid #ddd; padding: 12px;">${item.onLeaveCount}</td>
              </tr>
            `,
              )
              .join('')}
          </tbody>
        </table>
      </div>
    `

    // Create iframe for printing
    const iframe = document.createElement('iframe')
    iframe.style.position = 'absolute'
    iframe.style.width = '0'
    iframe.style.height = '0'
    iframe.style.border = 'none'

    document.body.appendChild(iframe)

    const iframeDoc = iframe.contentWindow?.document
    if (iframeDoc) {
      iframeDoc.open()
      iframeDoc.write(printContent)
      iframeDoc.close()

      // Wait for content to load then print
      iframe.contentWindow?.focus()
      iframe.contentWindow?.print()

      // Remove iframe after printing
      setTimeout(() => {
        document.body.removeChild(iframe)
      }, 1000)
    }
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
                <div>
                  <DatePicker
                    selected={searchParams.month ? new Date(searchParams.month + '-01') : null}
                    onChange={handleMonthChange}
                    showMonthYearPicker
                    dateFormat='MMM yyyy'
                    placeholderText='Select Month'
                    className='text-foreground-varient block w-full rounded-md border border-divider bg-content1 px-2 py-1.5 pl-4 capitalize text-foreground outline-none sm:text-sm sm:leading-6'
                    isClearable
                  />
                </div>
                <Button size='sm' className='mt-1.5' type='submit' disabled={loading}>
                  Search
                </Button>
              </div>
            </form>
          </div>
          <div className='flex flex-wrap gap-3'>
            <div>
              <Button className='text-xs sm:text-sm' shadow='sm' size='xs' onClick={handlePrint} disabled={printLoading}>
                <Printer size={11} />
                {printLoading ? 'Loading...' : 'Print All'}
              </Button>
            </div>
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
