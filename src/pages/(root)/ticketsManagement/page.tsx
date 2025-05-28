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

  const ticketsHistoryHeadData = {
    Name: '',
    Title: '',

    Department: '',
    Status: '',
  }
  const ticketsHistoryData = ticketsHistory
    .map(
      ({
        user,
        id,
        department,

        status,
        title,
      }) => {
        formatTimeFromTimestamp
        return {
          id,
          name: user.first_name + ' ' + user.last_name,
          title,

          department,
          status,
        }
      },
    )
    .sort((a, b) => b.id - a.id)
  console.log('ticketsHistoryData', ticketsHistoryData)
  return (
    <>
      {(user?.roles[0].name === 'admin' || user?.roles[0].name === 'hr') && (
        <Table>
          <TableHead data={ticketsHistoryHeadData} />
          <TableRow data={ticketsHistoryData} idColumn={false} maxwidth searchQuery={''}></TableRow>
        </Table>
      )}
    </>
  )
}

export default page
