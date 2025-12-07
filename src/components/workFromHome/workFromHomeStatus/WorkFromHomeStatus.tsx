import { useEffect } from 'react'
import { useWorkFromHome } from '@src/hooks/useWorkFromHome'
import { dateFormat } from '@src/components/functions/functions'
import { Table, TableHead, TableRow } from '@src/components/ui/table'

export const WorkFromHomeStatus = () => {
  const { fetchSingleRecord, workFromHome } = useWorkFromHome()

  useEffect(() => {
    fetchSingleRecord(`work-from-home/my-work-from-home`)
  }, [])

  const tableHeadData: any = {
    'Start Date': '',
    'End Date': '',
    'No of Days': 0,
    Status: '',
    Equipment: '',
    Reason: '',
    File: '',
    Remarks: '',
  }

  const employeeUserFilteredData =
    workFromHome &&
    workFromHome?.map(
      ({ id, start_date, end_date, days_requested, approved_by, rejected_by, status, equipment, reason, file }) => {
        let remarks = ''
        if (approved_by) remarks += `${approved_by.first_name} ${approved_by.last_name}`
        if (rejected_by) remarks += `${rejected_by.first_name} ${rejected_by.last_name}`
        return {
          id,
          start_date: dateFormat(start_date),
          end_date: dateFormat(end_date),
          days_requested,
          Status: status, // Changed to uppercase to match table header
          equipment: equipment ? 'True' : 'False',
          reason,
          file,
          remarks: remarks.trim(),
        }
      },
    )

  const sortedData = employeeUserFilteredData?.sort((a, b) => Number(b.id) - Number(a.id))

  return (
    <div className='space-y-4'>
      {sortedData && sortedData.length > 0 ? (
        <div className='overflow-hidden rounded-2xl border border-slate-200/70 bg-white shadow-sm'>
          <Table>
            <TableHead data={tableHeadData} />
            <TableRow maxwidth={true} data={sortedData} searchQuery={''}></TableRow>
          </Table>
        </div>
      ) : (
        <div className='rounded-2xl border border-slate-200/70 bg-slate-50/50 px-6 py-12 text-center'>
          <p className='text-sm font-medium text-slate-500'>No work from home records found</p>
          <p className='mt-1 text-xs text-slate-400'>Your WFH history will appear here once you apply for work from home.</p>
        </div>
      )}
    </div>
  )
}
