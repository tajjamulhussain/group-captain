import { useEffect, useState } from 'react'
import { useAuth } from '@src/hooks'
import { useTickets } from '@src/hooks/useTickets'
import { formatDate } from '@src/components/functions/functions'
// import { formatTimeFromTimestamp } from '@src/components/functions/functions'
import TicketsSearch from '@src/components/ticketsSearch/TicketsSearch'
import { Table, TableHead, TableRow } from '@src/components/ui/table'

const Page = () => {
  const { user } = useAuth()
  const { ticketsHistory, fetchAllTicketsRecord } = useTickets()
  const [filteredTickets, setFilteredTickets] = useState<any>([])
  const [selectedStatus, setSelectedStatus] = useState<string | null>(null)

  useEffect(() => {
    fetchAllTicketsRecord('tickets')
  }, [])

  const ticketsHistoryHeadData = {
    'Ticket Id': '',
    'Created At': '',
    Name: '',
    Title: '',
    Department: '',
    Status: '',
    'Updated At': '',
    Remarks: '',
  }

  useEffect(() => {
    const filtered = ticketsHistory
      .map(({ user, id, created_at, updated_at, department, status, title, approved_by }) => ({
        id,
        ticketid: id,
        created_at: formatDate(created_at),
        // + ' ' + formatTimeFromTimestamp(created_at),
        name: user.first_name + ' ' + user.last_name,
        title,
        department,
        status,
        updated_at: formatDate(updated_at),
        approved_by,
      }))
      .filter((ticket) => (selectedStatus ? ticket.status === selectedStatus : true))
      .sort((a, b) => b.ticketid - a.ticketid)

    setFilteredTickets(filtered)
  }, [ticketsHistory, selectedStatus])

  return (
    <>
      <div className='space-y-3'>
        <div className='w-1/5'>
          <TicketsSearch onStatusSelect={setSelectedStatus} />
        </div>

        {(user?.roles[0].name === 'admin' || user?.roles[0].name === 'hr') && (
          <Table>
            <TableHead data={ticketsHistoryHeadData} />
            <TableRow data={filteredTickets} maxwidth searchQuery={''}></TableRow>
          </Table>
        )}
      </div>
    </>
  )
}

export default Page
