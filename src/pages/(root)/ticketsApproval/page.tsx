import { useEffect } from 'react'
import { useAuth } from '@src/hooks'
import { useTickets } from '@src/hooks/useTickets'
import { formatTimeFromTimestamp } from '@src/components/functions/functions'
import { Table, TableHead, TableRow } from '@src/components/ui/table'

const page = () => {
  const { user } = useAuth()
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
    Date: '',
    'Previos Check In Time': '',
    'Applied Check In Time': '',
    'Previos Check Out Time': '',
    'Applied Check Out Time': '',
    Department: '',
    Status: '',
    'Status Button': '',
  }
  const ticketsHistoryData = ticketsHistory
    ?.filter((ticket) => ticket.status === 'pending')
    .map(
      ({
        user,
        id,
        department,
        description,
        status,
        title,
        status_button,
        date,
        checkin_time,
        checkout_time,
        checkinTime,
        checkoutTime,
      }) => {
        formatTimeFromTimestamp
        return {
          id,
          name: user.first_name + ' ' + user.last_name,
          title,
          description,
          date: date,
          checkinTime: (checkin_time ? formatTimeFromTimestamp(checkinTime) : '') || '-',
          checkin_time: formatTimeFromTimestamp(checkin_time) || '-',

          checkoutTime: (checkout_time ? formatTimeFromTimestamp(checkoutTime) : '') || '-',
          checkout_time: formatTimeFromTimestamp(checkout_time) || '-',
          // checkoutTime: formatTimeFromTimestamp(checkoutTime),
          // checkout_time: formatTimeFromTimestamp(checkout_time),

          department,
          status,
          status_button,
        }
      },
    )
  console.log('ticketsHistoryData', ticketsHistoryData)
  return (
    <>
      {(user?.roles[0].name === 'admin' || user?.roles[0].name === 'hr') && (
        <Table>
          <TableHead data={ticketsHistoryHeadData} />
          <TableRow data={ticketsHistoryData} idColumn={false} searchQuery={''}></TableRow>
        </Table>
      )}
    </>
  )
}

export default page
