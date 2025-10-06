import { useEffect, useState } from 'react'
import { useLeave } from '@src/hooks/useLeave'
import { Button } from '@src/components/ui/button'
import { Select } from '@src/components/ui/select/Select'
import { Table, TableHead, TableRow } from '@src/components/ui/table'
import { searchData } from './data'

// Adjust the import path as needed

const tableHeadData: any = {
  'Employee Id': 0,
  'Employee Name': '',
  'Leave Type': '',
  'Start Date': '',
  'End Date': '',
  'No of Days': '',
  Status: '',
  Remarks: '',
}

const page = () => {
  const { fetchAllLeaveRecord, approvedLeaves, pagination } = useLeave()
  const [page, setPage] = useState(1)
  const [selectedView, setSelectedView] = useState<string>('All') // Default to 'All'

  useEffect(() => {
    if (selectedView === 'Unpaid Leaves') {
      fetchAllLeaveRecord(`leaves/all-approved-unpaid-leave-history?page=${page}`)
    } else {
      fetchAllLeaveRecord(`leaves/all-approved-leave-history?page=${page}`)
    }
  }, [page, selectedView])

  const handleViewChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedView(event.target.value)
    setPage(1) // Reset to first page when changing view
  }

  const leavesData =
    approvedLeaves?.map(
      ({ leaveType, status, startDate, endDate, leaveDuration, daysRequested, user, approvedBy, rejectedBy }) => {
        const formatDate = (dateStr: string) => {
          const date = new Date(dateStr)
          const weekday = date.toLocaleDateString('en-US', { weekday: 'long' })
          const day = date.getDate()
          const month = date.toLocaleDateString('en-US', { month: 'long' })
          const year = date.getFullYear()
          return `${weekday} ${day}, ${month} ${year}`
        }
        const remarks =
          approvedBy !== null ? approvedBy
          : rejectedBy !== null ? rejectedBy
          : '—'
        return {
          id: user.id,
          'Employee Id': user.employeeId,
          'Employee Name': `${user?.firstName ?? ''} ${user?.lastName ?? ''}`,
          'Leave Type': leaveType,
          'Start Date': formatDate(startDate),
          'End Date': formatDate(endDate),
          'No of Days': leaveDuration ?? daysRequested,
          Status: status,
          Remarks: remarks,
        }
      },
    ) ?? []

  const totalPages = pagination?.last_page ?? 1
  const currentPage = pagination?.current_page ?? 1

  // Filter the searchData to exclude the searchTerm option and get only leave types
  const viewOptions = searchData.filter((option: any) => option.name !== 'searchTerm')

  return (
    <div>
      <h1 className='mb-2 text-center text-lg font-bold'>Approved Leave History</h1>

      <div className='mb-4 flex items-center gap-3'>
        <Select className='w-full' name='leaveType' value={selectedView} handleChange={handleViewChange} options={viewOptions} />
      </div>

      <Table>
        <TableHead data={tableHeadData} />
        <TableRow data={leavesData} searchQuery={''} rowClickNavigatePath={''} />
      </Table>

      <div className='mt-4 flex justify-center gap-2 text-white'>
        <Button
          icon={'chevron-left'}
          size='xs'
          shadow='md'
          variant='flat'
          rounded='md'
          onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
          disabled={currentPage === 1}
        />

        <Button
          className='cursor-default rounded border-none bg-foreground px-3 py-1 text-background transition'
          size='xs'
          shadow='md'
          variant='flat'
          rounded='full'
        >
          {currentPage}
        </Button>

        <Button
          icon={'chevron-right'}
          size='xs'
          shadow='md'
          variant='flat'
          rounded='md'
          onClick={() => setPage((prev) => Math.min(prev + 1, totalPages))}
          disabled={currentPage === totalPages}
        />
      </div>
    </div>
  )
}

export default page
