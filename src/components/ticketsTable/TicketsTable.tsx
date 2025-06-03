import { useEffect, useState } from 'react'
import { useAuth } from '@src/hooks'
import { useTickets } from '@src/hooks/useTickets'
import { formatTimeFromTimestamp } from '@src/components/functions/functions'
import { Table, TableHead, TableRow } from '@src/components/ui/table'
import TicketsSearch from '../ticketsSearch/TicketsSearch'

const TicketsTable = () => {
  const { user } = useAuth()
  const { singleUserTicketHistory, fetchSingleUserTicketsRecord } = useTickets()
  const [filteredTickets, setFilteredTickets] = useState<any>([])
  const [selectedStatus, setSelectedStatus] = useState<string | null>(null)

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
  useEffect(() => {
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
      .filter((ticket) => (selectedStatus ? ticket.status === selectedStatus : true))
      .sort((a, b) => b.id - a.id)

    setFilteredTickets(ticketsHistoryData)
    console.log('ticketsHistoryData', ticketsHistoryData)
  }, [selectedStatus, singleUserTicketHistory])

  return (
    <>
      <div className='space-y-3'>
        {' '}
        <div className='w-1/5'>
          <TicketsSearch onStatusSelect={setSelectedStatus} />
        </div>
        <Table>
          <TableHead data={ticketsHistoryHeadData} />
          <TableRow data={filteredTickets} idColumn={false} searchQuery={''}></TableRow>
        </Table>
      </div>
    </>
  )
}

export default TicketsTable
