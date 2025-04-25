import { useEffect, useState } from 'react'
import { useAuth } from '@src/hooks'
import { useWorkFromHome } from '@src/hooks/useWorkFromHome'
import { Button } from '@src/components/ui/button'
import { Table, TableHead, TableRow } from '@src/components/ui/table'

export const WorkFromHomeHistory = () => {
  const { user } = useAuth()
  const { fetchAllRecord, wfhHistory, pagination } = useWorkFromHome()
  const [page, setPage] = useState(1)

  const wfhApprovalRole = user?.roles.find(
    (rol) => rol.name === 'admin' || rol.name === 'team' || rol.name === 'manager' || rol.name === 'hr',
  )

  useEffect(() => {
    wfhApprovalRole && fetchAllRecord(`work-from-home/history/${id}?page=${page}`)
  }, [page])

  const tableHeadData: any = {
    'Start Date': '',
    'End Date': '',
    'Days Requested': 0,
    Reason: '',
    Status: '',
    Remarks: '',
  }

  const employeeUserFilteredData = wfhHistory?.map(
    ({ user_id, id, start_date, end_date, days_requested, status, reason, approved_by, rejected_by }) => {
      let remarks = ''
      if (approved_by) remarks += `${approved_by.first_name} ${approved_by.last_name}`
      if (rejected_by) remarks += `${rejected_by.first_name} ${rejected_by.last_name}`
      return {
        id,
        user_id,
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

  const filteredLeaves = employeeUserFilteredData?.filter((wfh) => wfh.user_id === Number(id))

  const sortedData = filteredLeaves?.sort((a, b) => Number(b.id) - Number(a.id))

  const totalPages = pagination?.last_page ?? 1

  const getVisiblePages = (current: number, total: number) => {
    if (total <= 3) return [...Array(total)].map((_, i) => i + 1)

    if (current <= 2) return [1, 2, 3]
    if (current >= total - 1) return [total - 2, total - 1, total]

    return [current - 1, current, current + 1]
  }

  const visiblePages = getVisiblePages(page, totalPages)
  return (
    <>
      <Table>
        <TableHead data={tableHeadData} />
        <TableRow data={sortedData} searchQuery={''}></TableRow>
      </Table>
      {sortedData.length === 0 ?
        <h6 className='text-center text-sm font-bold'> Empty </h6>
      : ''}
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
    </>
  )
}
