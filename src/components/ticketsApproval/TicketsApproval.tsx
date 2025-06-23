import { useEffect, useState } from 'react'
import { useAuth } from '@src/hooks'
import { useTickets } from '@src/hooks/useTickets'
import { formatDate } from '@src/components/functions/functions'
import TicketsSearch from '@src/components/ticketsSearch/TicketsSearch'
import { Table, TableHead, TableRow } from '@src/components/ui/table'

const TicketsApproval = ({ resolved }: { resolved?: boolean }) => {
  const { user } = useAuth()
  const { ticketsHistory, fetchAllTicketsRecord } = useTickets()
  const [filteredTickets, setFilteredTickets] = useState<any>([])
  const [selectedStatus, setSelectedStatus] = useState<string | null>(null)

  useEffect(() => {
    fetchAllTicketsRecord('tickets')
  }, [])

  const ticketsHistoryHeadData = {
    'Ticket Id': '',
    Name: '',
    Title: '',
    Department: '',
    Status: '',
    'Updated At': '',
    Remarks: '',
    'Created At': '',
  }
  console.log('ticketsHistory', ticketsHistory)
  const resolvedFilteredTicketes = ticketsHistory.filter((ticket) => ticket.status === 'Closed' || ticket.status === 'Resolved')
  const notResolvedTickets = ticketsHistory.filter((ticket) => ticket.status !== 'Closed' && ticket.status !== 'Resolved')

  const filterTicktesData = resolved ? resolvedFilteredTicketes : notResolvedTickets

  useEffect(() => {
    const filtered = filterTicktesData
      .map(({ user, id, created_at, updated_at, department, status, title, approved_by }) => ({
        id,
        ticketid: id,
        usernamee: user.first_name + ' ' + user.last_name,
        title,
        department,
        status,
        updated_at: formatDate(updated_at),
        approved_by,
        created_at: formatDate(created_at),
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

export default TicketsApproval
