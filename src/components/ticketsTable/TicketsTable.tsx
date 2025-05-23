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
  console.log('singleUserTicketHistory', singleUserTicketHistory)
  const ticketsHistoryHeadData = {
    Name: '',
    Title: '',
    Description: '',
    Date: '',
    ' Check In Time': '',
    ' Check Out Time': '',
    Department: '',
    Status: '',
  }
  const ticketsHistoryData = singleUserTicketHistory.map(
    ({ user, id, department, description, status, title, date, checkin_time, checkout_time, checkinTime, checkoutTime }) => {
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
        // checkin_time: formatTimeFromTimestamp(checkin_time),
        // checkout_time: formatTimeFromTimestamp(checkout_time),
        department,
        status,
      }
    },
  )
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
