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
          status,
          equipment: equipment ? 'True' : 'False',
          reason,
          file,
          remarks: remarks.trim(),
        }
      },
    )

  const sortedData = employeeUserFilteredData?.sort((a, b) => Number(b.id) - Number(a.id))

  return (
    <div className='space-y-3 px-2 md:px-0'>
      <h1 className='text-center font-primary text-lg font-bold'> WFH Status </h1>
      <Table>
        <TableHead data={tableHeadData} />
        <TableRow maxwidth={true} data={sortedData} searchQuery={''}></TableRow>
      </Table>
    </div>
  )
}
