import { useEffect } from 'react'
import { useAuth } from '@src/hooks'
import { useTickets } from '@src/hooks/useTickets'
import { formatTimeFromTimestamp } from '@src/components/functions/functions'
import { Table, TableHead, TableRow } from '@src/components/ui/table'

const TicketsTable = () => {
  const { user } = useAuth()
  const { singleUserTicketHistory, fetchSingleUserTicketsRecord } = useTickets()

  useEffect(() => {
    fetchSingleUserTicketsRecord(`tickets/${user?.id}`)
  }, [])

  const ticketsHistoryHeadData = {
    Name: '',
    Title: '',
    Department: '',
    Status: '',
    Remarks: '',
  }
  const ticketsHistoryData = singleUserTicketHistory
    .map(({ user, id, department, status, title, approved_by }) => {
      formatTimeFromTimestamp
      return {
        id,
        name: user.first_name + ' ' + user.last_name,
        title,
        department,
        status,
        approved_by,
      }
    })
    .sort((a, b) => b.id - a.id)
  console.log('ticketsHistoryData', ticketsHistoryData)
  return (
    <>
      <Table>
        <TableHead data={ticketsHistoryHeadData} />
        <TableRow data={ticketsHistoryData} idColumn={false} searchQuery={''}></TableRow>
      </Table>
    </>
  )
}

export default TicketsTable
