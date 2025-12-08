import { useEffect, useState } from 'react'
import { getRecordsApi } from '@src/api/endpoints'
import { Printer, Search, X } from 'lucide-react'
import { toast } from 'react-toastify'
import { useAuth } from '@src/hooks'
import { useCheckin } from '@src/hooks/useCheckin'
import { dateFormat, formatedDate } from '@src/components/functions/functions'
import { Button } from '@src/components/ui/button'
import { DatePick } from '@src/components/ui/datePick/DatePick'
import { LimitFilter } from './limitFilter/LimitFilter'

interface TopBarFiltersType {
  page: any
  setPage: React.Dispatch<React.SetStateAction<number>>
}
export const TopBarFilters = ({ page, setPage }: TopBarFiltersType) => {
  const [filter, setFilter] = useState('all')
  const [isOpen, setIsOpen] = useState(false)
  const [toDate, setToDate] = useState<any>()
  const [fromDate, setFromDate] = useState<any>()
  const [recordLength, setRecordLength] = useState<any>(null)
  const [selectedOption, setSelectedOption] = useState<any>(null)
  const [printLoading, setPrintLoading] = useState(false)

  const { user } = useAuth()
  const { fetchHistory } = useCheckin()

  const queryParams = new URLSearchParams(window.location.search)
  const id = queryParams.get('id')
  const idd = id ? id : user?.id

  const adminHrManagerrole =
    user?.roles[0].name === 'admin' ||
    user?.roles[0].name === 'manager' ||
    user?.roles[0].name === 'hr' ||
    user?.roles[0].name === 'team' ||
    user?.roles[0].name === 'accounts'

  // Check if user has accounts role
  const isAccountsRole = user?.roles.find((role) => role.name === 'accounts')
  let limitLength = recordLength ? recordLength : 7

  const getFetchUrl = () => {
    // Don't fetch if user ID is not available
    if (!idd) {
      return ''
    }
    
    if (!adminHrManagerrole) {
      // Non-admin role gets default history
      fetchHistory(`attendence/history/${idd}?&page=${page}`)
      return ''
    }
    
    // For admin/manager roles
    if (adminHrManagerrole) {
      // For 'all' filter, if dates are not set, fetch without date filters
      if (filter === 'all') {
        if (!fromDate || !toDate) {
          return `attendence/history/${idd}?limit=${limitLength}&page=${page}`
        }
        return `attendence/history/${idd}?fromDate=${fromDate}&toDate=${toDate}&limit=${limitLength}&page=${page}`
      }
      
      // For other filters, dates are required
      if (!fromDate || !toDate) {
        return '' // Don't fetch if dates are not set for filtered queries
      }
      
      if (filter === 'less_than_9_hours')
        return `attendence/history/${idd}?fromDate=${fromDate}&toDate=${toDate}&less_than_9_hours=true&limit=${limitLength}&page=${page}`
      if (filter === 'checked-out-missing')
        return `attendence/history/${idd}?fromDate=${fromDate}&toDate=${toDate}&status=checked-out-missing&limit=${limitLength}&page=${page}`
      if (filter === 'check-in-missing')
        return `attendence/history/${idd}?fromDate=${fromDate}&toDate=${toDate}&status=check-in-missing&limit=${limitLength}&page=${page}`
    }
    return ''
  }

  const handleDateSearch = () => {
    // Don't fetch if user ID is not available
    if (!idd) {
      return
    }
    
    filter === 'less_than_9_hours' ?
      fetchHistory(
        `attendence/history/${idd}?fromDate=${fromDate}&toDate=${toDate}&less_than_9_hours=true&limit=${limitLength}&page=${page} `,
      )
    : filter === 'all' ?
      fetchHistory(`attendence/history/${idd}?fromDate=${fromDate}&toDate=${toDate}&limit=${limitLength}&page=${page} `)
    : fetchHistory(
        `attendence/history/${idd}?fromDate=${fromDate}&toDate=${toDate}&status=${filter}&limit=${limitLength}&page=${page} `,
      )
  }

  useEffect(() => {
    // Only fetch if user ID is available
    if (!idd) {
      return
    }
    const url = getFetchUrl()
    if (url) fetchHistory(url)
  }, [id, page, idd, filter, fromDate, toDate, limitLength])

  const handleChangeSelect = (e: any) => {
    // setFromDate(null)
    // setToDate(null)
    setPage(1)
    setFilter(e.target.value)
  }

  const handleRemoveSearch = () => {
    // Don't fetch if user ID is not available
    if (!idd) {
      return
    }
    setFromDate(null)
    setToDate(null)
    const url = getFetchUrl()
    if (url) fetchHistory(url)
  }

  const handleshowRecord = (value: string) => {
    const newValue = Number(value) // Convert value to number if necessary
    setRecordLength(newValue) // Assuming setRecordLength expects a number
    setSelectedOption(value) // Update the selected option
    setIsOpen(false) // Close dropdown
    fetchFilteredHistory(newValue) // Fetch data
  }

  const fetchFilteredHistory = (limit: number) => {
    // Don't fetch if user ID is not available
    if (!idd) {
      return
    }
    
    const baseURL = `attendence/history/${idd}?fromDate=${fromDate}&toDate=${toDate}&limit=${limit}&page=${page}`

    let url
    switch (filter) {
      case 'less_than_9_hours':
        url = `${baseURL}&less_than_9_hours=true`
        break
      case 'all':
        url = baseURL
        break
      default:
        url = `${baseURL}&status=${filter}`
        break
    }

    fetchHistory(url)
  }

  const handlePrint = async () => {
    setPrintLoading(true)
    try {
      // Build the same query parameters that are used for the table
      const queryParams = new URLSearchParams()

      if (fromDate) queryParams.append('fromDate', fromDate)
      if (toDate) queryParams.append('toDate', toDate)
      if (filter !== 'all') queryParams.append('status', filter)
      if (filter === 'less_than_9_hours') queryParams.append('less_than_9_hours', 'true')

      const queryString = queryParams.toString()
      const url = `/attendence/print-history/${idd}${queryString ? `?${queryString}` : ''}`

      const response: any = await getRecordsApi(url)
      if (response.code === 200) {
        const { user, attendanceHistory, totalRecords, stats } = response.data || {}

        // Validate required data
        if (!user || !attendanceHistory) {
          toast.error('Invalid data received from server')
          return
        }

        openPrintWindow({ user, attendanceHistory, totalRecords, stats })
      } else {
        toast.error('Failed to fetch print data')
      }
    } catch (error) {
      toast.error('Error loading print data')
    } finally {
      setPrintLoading(false)
    }
  }

  const openPrintWindow = (data: any) => {
    const { user, attendanceHistory } = data
    const currentDate = new Date().toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })

    // Format time helper function
    const formatTime = (dateString: string | null): string => {
      if (!dateString) return '-'
      const date = new Date(dateString)
      return `${String(date.getUTCHours()).padStart(2, '0')}:${String(date.getUTCMinutes()).padStart(2, '0')}`
    }

    // Format date helper function - use same function as table
    const formatDate = (dateString: string | null): string => {
      if (!dateString) return '-'
      return dateFormat(new Date(dateString)) || '-'
    }

    // Get current filter info for the report
    const getFilterInfo = () => {
      let filterInfo = []
      if (fromDate && toDate) {
        filterInfo.push(`Date Range: ${fromDate} to ${toDate}`)
      }
      if (filter !== 'all') {
        const filterLabels: Record<string, string> = {
          'check-in-missing': 'Check-in Missing',
          'checked-out-missing': 'Check-out Missing',
          less_than_9_hours: 'Hours Not Completed',
        }
        filterInfo.push(`Filter: ${filterLabels[filter] || filter}`)
      }
      return filterInfo.length > 0 ? filterInfo.join(' | ') : 'All Records'
    }

    // Create print content
    const printContent = `
      <div style="font-family: Arial, sans-serif; padding: 20px;">
        <h1 style="text-align: center; margin-bottom: 10px;">Check-in/Check-out History Report</h1>
        <p style="text-align: center; margin-bottom: 10px; color: #666;">Generated on: ${currentDate}</p>
        <p style="text-align: center; margin-bottom: 30px; color: #888; font-size: 14px;">${getFilterInfo()}</p>
        
        <div style="margin-top: 30px; padding: 15px; background-color: #f0f0f0; border-radius: 5px;">
          <h3 style="margin-top: 0;">Employee Information</h3>
          <p><strong>Name:</strong> ${user.firstName} ${user.lastName}</p>
          <p><strong>Employee ID:</strong> ${user.employeeId}</p>
          <p><strong>Email:</strong> ${user.email}</p>
          <p><strong>Phone:</strong> ${user.phone}</p>
        </div>

        <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
          <thead>
            <tr>
              <th style="border: 1px solid #ddd; padding: 12px; background-color: #4a5568; color: white;">Date</th>
              <th style="border: 1px solid #ddd; padding: 12px; background-color: #4a5568; color: white;">Check In</th>
              <th style="border: 1px solid #ddd; padding: 12px; background-color: #4a5568; color: white;">Check Out</th>
              <th style="border: 1px solid #ddd; padding: 12px; background-color: #4a5568; color: white;">Break Out</th>
              <th style="border: 1px solid #ddd; padding: 12px; background-color: #4a5568; color: white;">Break In</th>
              <th style="border: 1px solid #ddd; padding: 12px; background-color: #4a5568; color: white;">Status</th>
            </tr>
          </thead>
          <tbody>
            ${(attendanceHistory || [])
              .map(
                (item: any, index: number) => `
              <tr style="${index % 2 === 0 ? 'background-color: #f8f9fa;' : ''}">
                <td style="border: 1px solid #ddd; padding: 12px;">${formatDate(item.check_in_time || item.created_at)}</td>
                <td style="border: 1px solid #ddd; padding: 12px;">${formatTime(item.check_in_time)}</td>
                <td style="border: 1px solid #ddd; padding: 12px;">${formatTime(item.check_out_time)}</td>
                <td style="border: 1px solid #ddd; padding: 12px;">${formatTime(item.break_out_time)}</td>
                <td style="border: 1px solid #ddd; padding: 12px;">${formatTime(item.break_in_time)}</td>
                <td style="border: 1px solid #ddd; padding: 12px;">${item.status || '-'}</td>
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
  return (
    <>
      {adminHrManagerrole && (
        <div className='mr-3 flex flex-col flex-wrap items-center justify-between lg:flex-row lg:py-0'>
          <div className='flex flex-col justify-center gap-4 lg:flex-row lg:items-end'>
            <select
              value={filter}
              onChange={handleChangeSelect}
              className='h-10 rounded-lg border px-2 py-1 dark-theme:bg-black dark-theme:!text-white'
            >
              <option value='all'>All</option>
              <option value='check-in-missing'>Check-in Missing</option>
              <option value='checked-out-missing'>Check-out Missing</option>
              <option value='less_than_9_hours'>Hours Not Completed</option>
            </select>
            <div className='flex items-center space-x-1 sm:space-x-2'>
              <div>
                <DatePick
                  handleChange={(e: any) => setFromDate(formatedDate(e))}
                  label=''
                  placeholder='From Date'
                  selectedDate={fromDate || ''}
                  name='fromDate'
                />
              </div>

              <div>
                <DatePick
                  handleChange={(e: any) => setToDate(formatedDate(e))}
                  label=''
                  placeholder='To Date'
                  selectedDate={toDate || ''}
                  name='toDate'
                />
              </div>

              <Button size='xs' onClick={handleRemoveSearch}>
                <X size={11} />
              </Button>

              <Button size='xs' onClick={handleDateSearch}>
                <Search size={11} />
              </Button>
            </div>
          </div>
          <div className='flex items-center gap-3 py-4'>
            <LimitFilter
              selectedOption={selectedOption}
              setIsOpen={setIsOpen}
              handleshowRecord={handleshowRecord}
              isOpen={isOpen}
            />

            {isAccountsRole && (
              <Button className='text-xs sm:text-sm' shadow='sm' size='xs' onClick={handlePrint} disabled={printLoading}>
                <Printer size={11} />
                {printLoading ? 'Loading...' : 'Print History'}
              </Button>
            )}

            {/* <h4 className='space-x-1'>
              <span className='font-medium'>Total </span> <span className='font-bold'>{pagination?.total} </span>
            </h4> */}
          </div>
        </div>
      )}
    </>
  )
}
