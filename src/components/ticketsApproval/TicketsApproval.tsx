import { useEffect, useMemo, useState } from 'react'
import { useAuth } from '@src/hooks'
import { useTickets } from '@src/hooks/useTickets'
import { formatDate } from '@src/components/functions/functions'
import TicketsSearch from '@src/components/ticketsSearch/TicketsSearch'
import { Table, TableHead, TableRow } from '@src/components/ui/table'

const TicketsApproval = ({ resolved }: { resolved?: boolean }) => {
  const { user } = useAuth()
  const { ticketsHistory, fetchAllTicketsRecord } = useTickets()
  const [selectedStatus, setSelectedStatus] = useState<string | null>(null)
  const [selectedDepartment, setSelectedDepartment] = useState<string | null>(null)
  const [selectedTicketTitle, setSelectedTicketTitle] = useState<string | null>(null)

  useEffect(() => {
    fetchAllTicketsRecord('tickets')
  }, [fetchAllTicketsRecord])

  const ticketsHistoryHeadData = useMemo(
    () => ({
      'Ticket Id': '',
      Name: '',
      Title: '',
      Department: '',
      Status: '',
      'Updated At': '',
      Remarks: '',
      'Created At': '',
    }),
    [],
  )

  const resolvedFilteredTickets = useMemo(
    () => ticketsHistory.filter((ticket) => ticket.status === 'Closed' || ticket.status === 'Resolved'),
    [ticketsHistory],
  )
  const notResolvedTickets = useMemo(
    () => ticketsHistory.filter((ticket) => ticket.status !== 'Closed' && ticket.status !== 'Resolved'),
    [ticketsHistory],
  )

  const filteredTickets = useMemo(() => {
    const baseTickets = resolved ? resolvedFilteredTickets : notResolvedTickets

    return baseTickets
      .map(({ user, id, created_at, updated_at, department, status, title, approved_by }) => ({
        id,
        ticketid: id,
        usernamee: `${user.first_name} ${user.last_name}`,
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
          (selectedTicketTitle ? ticket.title === selectedTicketTitle : true),
      )
      .sort((a, b) => b.ticketid - a.ticketid)
  }, [resolved, resolvedFilteredTickets, notResolvedTickets, selectedStatus, selectedDepartment, selectedTicketTitle])

  const canViewTable = ['admin', 'hr', 'accounts', 'msi'].includes(user?.roles?.[0]?.name ?? '')

  return (
    <div className='flex flex-col gap-6'>
      <section className='relative z-10 rounded-3xl border border-slate-200/70 bg-white/95 p-6 shadow-lg shadow-slate-900/10 backdrop-blur-sm sm:p-8'>
        <div className='flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between'>
          <div className='space-y-1'>
            <h2 className='text-lg font-semibold text-slate-900'>Filter tickets</h2>
            <p className='text-sm text-slate-500'>
              Refine by status, department, or template to find the work that needs your attention.
            </p>
          </div>
        </div>
        <div className='mt-4 rounded-2xl border border-slate-200/70 bg-white px-4 py-5 shadow-sm md:px-6 md:py-6'>
          <TicketsSearch
            className='flex-wrap gap-3 md:flex-nowrap'
            onStatusSelect={setSelectedStatus}
            onDepartmentSelect={(dept) => {
              setSelectedDepartment(dept as any)
            }}
            onTicketSelect={resolved ? setSelectedTicketTitle : undefined}
          />
        </div>
      </section>

      <section className='rounded-3xl border border-slate-200/70 bg-white/95 shadow-lg shadow-slate-900/10 backdrop-blur-sm'>
        <header className='flex flex-col gap-2 border-b border-slate-200/70 px-6 py-5 sm:flex-row sm:items-end sm:justify-between'>
          <div>
            <h2 className='text-lg font-semibold text-slate-900'>{resolved ? 'Resolved tickets' : 'Pending approvals'}</h2>
            <p className='text-sm text-slate-500'>Chronological view of tickets requiring review.</p>
          </div>
          <span className='rounded-full bg-slate-900/5 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-slate-600'>
            {filteredTickets.length} records
          </span>
        </header>

        {canViewTable ?
          filteredTickets.length > 0 ?
            <div className='overflow-x-auto px-2 py-4 sm:px-4'>
              <Table>
                <TableHead data={ticketsHistoryHeadData} />
                <TableRow data={filteredTickets} maxwidth searchQuery={''}></TableRow>
              </Table>
            </div>
          : <div className='flex flex-col items-center justify-center gap-2 px-6 py-16 text-center'>
              <p className='text-sm font-semibold text-slate-700'>No tickets match the current filters.</p>
              <p className='max-w-md text-xs text-slate-500'>
                Adjust the filter criteria above or check back when new requests arrive.
              </p>
            </div>

        : <div className='px-6 py-10 text-center text-sm text-slate-500'>
            You do not have permission to view ticket approvals.
          </div>
        }
      </section>
    </div>
  )
}

export default TicketsApproval
