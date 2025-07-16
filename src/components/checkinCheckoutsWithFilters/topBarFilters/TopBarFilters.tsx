import { useEffect, useState } from 'react'
import { Search, X } from 'lucide-react'
import { useAuth } from '@src/hooks'
import { useCheckin } from '@src/hooks/useCheckin'
import { formatedDate } from '@src/components/functions/functions'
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

  const { user } = useAuth()
  const { fetchHistory } = useCheckin()

  const queryParams = new URLSearchParams(window.location.search)
  const id = queryParams.get('id')
  const idd = id ? id : user?.id

  const adminHrManagerrole =
    user?.roles[0].name === 'admin' ||
    user?.roles[0].name === 'manager' ||
    user?.roles[0].name === 'hr' ||
    user?.roles[0].name === 'team'
  let limitLength = recordLength ? recordLength : 7

  const getFetchUrl = () => {
    if (!adminHrManagerrole) {
      // Non-admin role gets default history
      // fetchHistory(`attendence/history/${user?.id}`)
      fetchHistory(`attendence/history/${user?.id}&page=${page}`)
      return ''
    }
    if (adminHrManagerrole) {
      if (filter === 'less_than_9_hours')
        return `attendence/history/${idd}?fromDate=${fromDate}&toDate=${toDate}&less_than_9_hours=true&limit=${limitLength}&page=${page}`
      if (filter === 'checked-out-missing')
        return `attendence/history/${idd}?fromDate=${fromDate}&toDate=${toDate}&status=checked-out-missing&limit=${limitLength}&page=${page}`
      if (filter === 'check-in-missing')
        return `attendence/history/${idd}?fromDate=${fromDate}&toDate=${toDate}&status=check-in-missing&limit=${limitLength}&page=${page}`
    }
    if (filter === 'all' && adminHrManagerrole)
      return `attendence/history/${idd}?fromDate=${fromDate}&toDate=${toDate}&limit=${limitLength}&page=${page}`
    return ''
  }

  const handleDateSearch = () => {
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
    const url = getFetchUrl()
    if (url) fetchHistory(url)
  }, [id, page])

  const handleChangeSelect = (e: any) => {
    // setFromDate(null)
    // setToDate(null)
    setPage(1)
    setFilter(e.target.value)
  }

  const handleRemoveSearch = () => {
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

            {/* <h4 className='space-x-1'>
              <span className='font-medium'>Total </span> <span className='font-bold'>{pagination?.total} </span>
            </h4> */}
          </div>
        </div>
      )}
    </>
  )
}
