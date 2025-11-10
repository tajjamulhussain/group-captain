import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import TicketsTable from '@src/components/ticketsTable/TicketsTable'
import { Button } from '@src/components/ui/button'
import { useTickets } from '@src/hooks/useTickets'

const TicketsPage = () => {
  const navigate = useNavigate()
  const { singleUserTicketHistory } = useTickets()

  const ticketStats = useMemo(() => {
    const total = singleUserTicketHistory.length
    const open = singleUserTicketHistory.filter((ticket: any) => {
      const status = ticket.status?.toLowerCase()
      return status === 'pending' || status === 'new'
    }).length
    const resolved = singleUserTicketHistory.filter((ticket: any) => ticket.status?.toLowerCase() === 'resolved').length
    return { total, open, resolved }
  }, [singleUserTicketHistory])

  return (
    <div className='min-h-screen bg-slate-100'>
      <div className='mx-auto flex max-w-7xl flex-col gap-8 px-4 pb-16 pt-10 sm:px-6 lg:px-8'>
        <section className='overflow-hidden rounded-3xl border border-slate-200/60 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8 shadow-xl shadow-slate-900/20 sm:p-10'>
          <div className='flex flex-col gap-6 text-white lg:flex-row lg:items-center lg:justify-between'>
            <div className='space-y-3'>
              <p className='text-xs font-semibold uppercase tracking-[0.4em] text-slate-200/80'>Service Desk</p>
              <h1 className='text-3xl font-semibold sm:text-4xl'>My Ticket History</h1>
              <p className='max-w-2xl text-sm text-slate-100/80'>Submit new requests, track responses, and keep a pulse on every ticket raised with People Ops, Admin, and MSI.</p>
            </div>
            <div className='flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6'>
              <div className='flex min-w-[160px] flex-col items-center rounded-2xl border border-white/10 bg-white/10 px-6 py-5 text-center backdrop-blur'>
                <p className='text-[11px] font-semibold uppercase tracking-[0.35em] text-slate-200/70'>Total Tickets</p>
                <p className='mt-2 text-3xl font-semibold tracking-tight'>{ticketStats.total.toString().padStart(2, '0')}</p>
              </div>
              <div className='flex min-w-[160px] flex-col items-center rounded-2xl border border-white/10 bg-white/10 px-6 py-5 text-center backdrop-blur'>
                <p className='text-[11px] font-semibold uppercase tracking-[0.35em] text-slate-200/70'>Open</p>
                <p className='mt-2 text-3xl font-semibold tracking-tight text-amber-200'>{ticketStats.open.toString().padStart(2, '0')}</p>
              </div>
              <div className='flex min-w-[160px] flex-col items-center rounded-2xl border border-white/10 bg-white/10 px-6 py-5 text-center backdrop-blur'>
                <p className='text-[11px] font-semibold uppercase tracking-[0.35em] text-slate-200/70'>Resolved</p>
                <p className='mt-2 text-3xl font-semibold tracking-tight text-emerald-200'>{ticketStats.resolved.toString().padStart(2, '0')}</p>
              </div>
            </div>
            <Button
              color='secondary'
              className='rounded-full px-6 py-2 text-sm font-semibold shadow-md shadow-slate-900/30'
              icon='plus'
              iconPlacement='start'
              onClick={() => navigate('createtickets')}
            >
              Create Ticket
            </Button>
          </div>
        </section>

        <section className='flex flex-col gap-6'>
          <TicketsTable />
        </section>
      </div>
    </div>
  )
}

export default TicketsPage
