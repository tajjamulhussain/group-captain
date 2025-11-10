import TicketsApproval from '@src/components/ticketsApproval/TicketsApproval'

const TicketsManagementPage = () => {
  return (
    <div className='min-h-screen bg-slate-100'>
      <div className='mx-auto flex max-w-7xl flex-col gap-8 px-4 pb-16 pt-10 sm:px-6 lg:px-8'>
        <section className='overflow-hidden rounded-3xl border border-slate-200/60 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8 shadow-xl shadow-slate-900/20 sm:p-10'>
          <div className='flex flex-col gap-6 text-white lg:flex-row lg:items-center lg:justify-between'>
            <div className='space-y-3'>
              <p className='text-xs font-semibold uppercase tracking-[0.4em] text-slate-200/80'>Service Desk</p>
              <h1 className='text-3xl font-semibold sm:text-4xl'>Tickets Management</h1>
              <p className='max-w-3xl text-sm text-slate-100/80'>Monitor incoming requests, apply filters to find priority items, and approve or resolve tickets directly from this control center.</p>
            </div>
            <div className='grid w-full gap-4 sm:grid-cols-2 lg:w-auto'>
              <div className='flex min-w-[160px] flex-col items-center rounded-2xl border border-white/10 bg-white/10 px-6 py-5 text-center backdrop-blur'>
                <p className='text-[11px] font-semibold uppercase tracking-[0.35em] text-slate-200/70'>Workflow focus</p>
                <p className='mt-2 text-2xl font-semibold tracking-tight'>Approvals</p>
              </div>
              <div className='flex min-w-[160px] flex-col items-center rounded-2xl border border-white/10 bg-white/10 px-6 py-5 text-center backdrop-blur'>
                <p className='text-[11px] font-semibold uppercase tracking-[0.35em] text-slate-200/70'>Filters</p>
                <p className='mt-2 text-2xl font-semibold tracking-tight'>Status · Dept</p>
              </div>
            </div>
          </div>
        </section>

        <section className='flex flex-col gap-6'>
          <TicketsApproval />
        </section>
      </div>
    </div>
  )
}

export default TicketsManagementPage
