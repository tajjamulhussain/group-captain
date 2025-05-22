import { useEffect } from 'react'
// import { useAuth } from '@src/hooks'
import { useTickets } from '@src/hooks/useTickets'
import { formatTimeFromTimestamp } from '@src/components/functions/functions'
import { Table, TableHead, TableRow } from '@src/components/ui/table'

const page = () => {
  // const { user } = useAuth()
  const { ticketsHistory, fetchAllTicketsRecord } = useTickets()

  useEffect(() => {
    fetchAllTicketsRecord('tickets')
  }, [])
  // useEffect(() => {

  //   fetchSingleTicketRecord(`/tickets/getHistoryByDate/${'checkin'}/${'2025-05-22'}`)
  // }, [])
  // console.log('userTicketsHistory', userTicketsHistory)
  // let ticketHistoryByRole: any[]

  // if (user?.roles[0]?.name === 'admin') {
  //   ticketHistoryByRole = ticketsHistory.filter((ticket) => ticket.department === 'Admin')
  // } else if (user?.roles[0]?.name === 'hr') {
  //   ticketHistoryByRole = ticketsHistory.filter((ticket) => ticket.department === 'HR')
  // } else if (user?.roles[0]?.name === 'msi') {
  //   ticketHistoryByRole = ticketsHistory.filter((ticket) => ticket.department === 'MSI')
  // } else {
  //   ticketHistoryByRole = []
  // }

  const ticketsHistoryHeadData = {
    Name: '',
    Title: '',
    Description: '',
    'Check In Time': '',
    'Check Out Time': '',
    Department: '',
    Status: '',
    'Status Button': '',
  }
  const ticketsHistoryData = ticketsHistory
    ?.filter((ticket) => ticket.status === 'pending')
    .map(({ user, id, department, description, status, title, status_button, checkin_time, checkout_time }) => {
      return {
        id,
        name: user.first_name,
        title,
        description,
        checkInTime: formatTimeFromTimestamp(checkin_time),
        checkOutTime: formatTimeFromTimestamp(checkout_time),
        department,
        status,
        status_button,
      }
    })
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

export default page
