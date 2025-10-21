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
  const [selectedDepartment, setSelectedDepartment] = useState()
  const [selectedTicketId, setSelectedTicketId] = useState<number | null>(null)

  useEffect(() => {
    fetchAllTicketsRecord('tickets')
  }, [])
  console.log('ticketsHistory', ticketsHistory)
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

  // Get HR department tickets for the dropdown (only for resolved page)
  const hrTickets = resolved ? ticketsHistory.filter((ticket) => ticket.department === 'HR') : []

  useEffect(() => {
    const filtered = filterTicktesData
      .map(({ user, id, created_at, updated_at, department, status, title, approved_by }) => ({
        id: id,
        ticketid: id,
        usernamee: user.first_name + ' ' + user.last_name,
        title,
        department,
        status,
        updated_at: formatDate(updated_at),
        approved_by,
        created_at: formatDate(created_at),
      }))
      .filter(
        (ticket) =>
          (selectedStatus ? ticket.status === selectedStatus : true) &&
          (selectedDepartment ? ticket.department === selectedDepartment : true) &&
          (selectedTicketId ? ticket.id === selectedTicketId : true),
      )
      .sort((a, b) => b.ticketid - a.ticketid)

    setFilteredTickets(filtered)
  }, [ticketsHistory, selectedStatus, selectedDepartment, selectedTicketId])
  console.log('selectedDepartment', selectedDepartment)
  return (
    <>
      <div className='space-y-3'>
        <div className='md:w-2/5'>
          <TicketsSearch
            onStatusSelect={setSelectedStatus}
            onDepartmentSelect={(dept) => {
              setSelectedDepartment(dept as any)
            }}
            onTicketSelect={resolved ? setSelectedTicketId : undefined}
            hrTickets={resolved ? hrTickets : []}
          />
        </div>

        {(user?.roles[0].name === 'admin' || user?.roles[0].name === 'hr' || user?.roles[0].name === 'accounts') && (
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
