import { useEffect, useState } from 'react'
import { useAuth } from '@src/hooks'
import { useTickets } from '@src/hooks/useTickets'
import { dateFormat } from '@src/components/functions/functions'
import TicketsSearch from '@src/components/ticketsSearch/TicketsSearch'
import { Table, TableHead, TableRow } from '@src/components/ui/table'

const TicketsTable = () => {
  const { user } = useAuth()
  const { singleUserTicketHistory, fetchSingleUserTicketsRecord } = useTickets()
  const [filteredTickets, setFilteredTickets] = useState<any>([])
  const [selectedStatus, setSelectedStatus] = useState<string | null>(null)
  const [selectedDepartment, setSelectedDepartment] = useState()

  useEffect(() => {
    fetchSingleUserTicketsRecord(`tickets/${user?.id}`)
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
  useEffect(() => {
    const filtered = singleUserTicketHistory
      .map(({ user, id, department, created_at, updated_at, status, title, approved_by }) => ({
        id,
        ticketid: id,
        name: user ? `${user.first_name} ${user.last_name}` : 'N/A',
        title,
        department,
        status,
        updated_at: dateFormat(updated_at),
        approved_by,
        created_at: dateFormat(created_at),
      }))
      .filter((ticket) => {
        if (selectedStatus && ticket.status !== selectedStatus) return false
        if (selectedDepartment && ticket.department !== selectedDepartment) return false
        return true
      })
      .sort((a, b) => b.id - a.id)

    setFilteredTickets(filtered)
  }, [selectedStatus, selectedDepartment, singleUserTicketHistory])

  return (
    <>
      <div className='space-y-3'>
        {' '}
        <div className='w-1/5'>
          <TicketsSearch
            onStatusSelect={setSelectedStatus}
            onDepartmentSelect={(dept) => {
              setSelectedDepartment(dept as any)
            }}
          />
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
