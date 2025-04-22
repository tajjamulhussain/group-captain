import { useEffect } from 'react'
import { useWorkFromHome } from '@src/hooks/useWorkFromHome'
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
    Reason: '',
  }

  const employeeUserFilteredData =
    workFromHome &&
    workFromHome?.map(({ id, start_date, end_date, days_requested, status, reason }) => {
      return {
        id,
        start_date,
        end_date,
        days_requested,
        status,
        reason,
      }
    })

  const sortedData = employeeUserFilteredData?.sort((a, b) => Number(b.id) - Number(a.id))

  return (
    <div className='space-y-3'>
      <h1 className='text-center font-primary text-lg font-bold'> WFH Status </h1>
      <Table>
        <TableHead data={tableHeadData} />
        <TableRow data={sortedData} searchQuery={''}></TableRow>
      </Table>
    </div>
  )
}
