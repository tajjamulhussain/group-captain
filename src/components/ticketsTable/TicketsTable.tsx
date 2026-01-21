import { useEffect, useState, useMemo } from 'react'
import { useAuth } from '@src/hooks'
import { useTickets } from '@src/hooks/useTickets'
import { dateFormat } from '@src/components/functions/functions'
import TicketsSearch from '@src/components/ticketsSearch/TicketsSearch'
import { Table, TableHead, TableRow } from '@src/components/ui/table'

const TicketsTable = () => {
  const { user } = useAuth()
  const { singleUserTicketHistory, fetchSingleUserTicketsRecord } = useTickets()
  const [selectedStatus, setSelectedStatus] = useState<string | null>(null)
  const [selectedDepartment, setSelectedDepartment] = useState()

  // Only fetch once when component mounts and user ID is available
  useEffect(() => {
    if (user?.id) {
      fetchSingleUserTicketsRecord(`tickets/${user.id}`)
    }
  }, [user?.id, fetchSingleUserTicketsRecord])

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
  // Optimize filtering with useMemo - only recalculate when dependencies change
  const filteredTickets = useMemo(() => {
    if (!Array.isArray(singleUserTicketHistory) || singleUserTicketHistory.length === 0) {
      return []
    }

    return singleUserTicketHistory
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
  }, [selectedStatus, selectedDepartment, singleUserTicketHistory])

  return (
    <div className='flex flex-col gap-6'>
      <section className='rounded-3xl z-10 border border-slate-200/70 bg-white/95 p-6 shadow-sm shadow-slate-900/10 backdrop-blur-sm sm:p-8'>
        <div className='flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
          <div>
            <h2 className='text-lg font-semibold text-slate-900'>Refine ticket view</h2>
            <p className='text-sm text-slate-500'>Filter by status or department to focus on the work that matters.</p>
          </div>
        </div>
        <div className='relative mt-4 rounded-2xl border border-slate-200/70 bg-white px-4 py-5 shadow-sm'>
          <TicketsSearch
            className='flex-wrap gap-3 md:flex-nowrap'
            onStatusSelect={setSelectedStatus}
            onDepartmentSelect={(dept) => {
              setSelectedDepartment(dept as any)
            }}
          />
        </div>
      </section>

      <section className='relative rounded-3xl border border-slate-200/70 bg-white/95 shadow-lg shadow-slate-900/10 backdrop-blur-sm'>
        <header className='flex flex-col gap-2 border-b border-slate-200/70 px-6 py-5 sm:flex-row sm:items-end sm:justify-between'>
          <div>
            <h2 className='text-lg font-semibold text-slate-900'>Ticket timeline</h2>
            <p className='text-sm text-slate-500'>Chronological log of every request you have raised.</p>
          </div>
          <span className='rounded-full bg-slate-900/5 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-slate-600'>
            {filteredTickets.length} records
          </span>
        </header>

        {filteredTickets.length > 0 ? (
          <div className='overflow-x-auto px-2 py-4 sm:px-4'>
            <Table>
              <TableHead data={ticketsHistoryHeadData} />
              <TableRow data={filteredTickets} idColumn={false} searchQuery={''}></TableRow>
            </Table>
          </div>
        ) : (
          <div className='flex flex-col items-center justify-center gap-2 px-6 py-16 text-center'>
            <p className='text-sm font-semibold text-slate-700'>No tickets match the current filters.</p>
            <p className='max-w-md text-xs text-slate-500'>Try adjusting the filters above or create a new ticket to start a fresh request.</p>
          </div>
        )}
      </section>
    </div>
  )
}

export default TicketsTable
